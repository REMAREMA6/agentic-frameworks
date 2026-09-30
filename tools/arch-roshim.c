#define _GNU_SOURCE
#include <dlfcn.h>
#include <errno.h>
#include <fcntl.h>
#include <limits.h>
#include <stdarg.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/stat.h>
#include <unistd.h>

static int initialized = 0;
static char allowed[PATH_MAX] = "";

static void init_once(void) {
  if (initialized) return;
  initialized = 1;
  const char *a = getenv("ARCH_SANDBOX_WRITE");
  if (a && *a) snprintf(allowed, sizeof allowed, "%s", a);
}

static void resolve_abs(const char *path, char *out, size_t n) {
  if (path[0] == '/') {
    snprintf(out, n, "%s", path);
  } else {
    char cwd[PATH_MAX];
    if (!getcwd(cwd, sizeof cwd)) snprintf(cwd, sizeof cwd, ".");
    snprintf(out, n, "%s/%s", cwd, path);
  }
}

static int is_char_device(const char *path) {
  struct stat st;
  if (stat(path, &st) != 0) return 0;
  return S_ISCHR(st.st_mode);
}

static int is_allowed_path(const char *path) {
  if (!path) return 0;
  init_once();
  char abs[PATH_MAX];
  resolve_abs(path, abs, sizeof abs);
  size_t len = strlen(allowed);
  if (allowed[0] && strncmp(abs, allowed, len) == 0 && (abs[len] == '/' || abs[len] == '\0')) return 1;
  if (is_char_device(abs)) return 1;
  return 0;
}

static int resolve_dirfd(int dirfd, const char *path, char *out, size_t n) {
  char link[64];
  char target[PATH_MAX];
  snprintf(link, sizeof link, "/proc/self/fd/%d", dirfd);
  ssize_t r = readlink(link, target, sizeof target - 1);
  if (r <= 0) return 0;
  target[r] = '\0';
  snprintf(out, n, "%s/%s", target, path);
  return 1;
}

#define CHECK(fd) (fd == AT_FDCWD)

static int is_allowed_at(int dirfd, const char *path) {
  if (CHECK(dirfd)) return is_allowed_path(path);
  char combined[PATH_MAX];
  if (!resolve_dirfd(dirfd, path, combined, sizeof combined)) return 0;
  return is_allowed_path(combined);
}

static int wants_write(int flags) {
  return flags & (O_WRONLY | O_RDWR | O_CREAT | O_TRUNC | O_APPEND);
}

static void *sym(const char *name) {
  return dlsym(RTLD_NEXT, name);
}

int open(const char *path, int flags, ...) {
  mode_t mode = 0;
  if (flags & O_CREAT) {
    va_list ap;
    va_start(ap, flags);
    mode = va_arg(ap, mode_t);
    va_end(ap);
  }
  if (wants_write(flags) && !is_allowed_path(path)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(const char *, int, ...) = sym("open");
  return real(path, flags, mode);
}

int open64(const char *path, int flags, ...) {
  mode_t mode = 0;
  if (flags & O_CREAT) {
    va_list ap;
    va_start(ap, flags);
    mode = va_arg(ap, mode_t);
    va_end(ap);
  }
  if (wants_write(flags) && !is_allowed_path(path)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(const char *, int, ...) = sym("open64");
  return real(path, flags, mode);
}

int openat(int dirfd, const char *path, int flags, ...) {
  mode_t mode = 0;
  if (flags & O_CREAT) {
    va_list ap;
    va_start(ap, flags);
    mode = va_arg(ap, mode_t);
    va_end(ap);
  }
  if (wants_write(flags)) {
    if (!is_allowed_at(dirfd, path)) {
      errno = EROFS;
      return -1;
    }
  }
  int (*real)(int, const char *, int, ...) = sym("openat");
  return real(dirfd, path, flags, mode);
}

int openat64(int dirfd, const char *path, int flags, ...) {
  mode_t mode = 0;
  if (flags & O_CREAT) {
    va_list ap;
    va_start(ap, flags);
    mode = va_arg(ap, mode_t);
    va_end(ap);
  }
  if (wants_write(flags)) {
    if (!is_allowed_at(dirfd, path)) {
      errno = EROFS;
      return -1;
    }
  }
  int (*real)(int, const char *, int, ...) = sym("openat64");
  return real(dirfd, path, flags, mode);
}

int creat(const char *path, mode_t mode) {
  if (!is_allowed_path(path)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(const char *, mode_t) = sym("creat");
  return real(path, mode);
}

int mkdir(const char *path, mode_t mode) {
  if (!is_allowed_path(path)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(const char *, mode_t) = sym("mkdir");
  return real(path, mode);
}

int mkdirat(int dirfd, const char *path, mode_t mode) {
  if (!is_allowed_at(dirfd, path)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(int, const char *, mode_t) = sym("mkdirat");
  return real(dirfd, path, mode);
}

int rmdir(const char *path) {
  if (!is_allowed_path(path)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(const char *) = sym("rmdir");
  return real(path);
}

int unlink(const char *path) {
  if (!is_allowed_path(path)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(const char *) = sym("unlink");
  return real(path);
}

int unlinkat(int dirfd, const char *path, int flags) {
  if (!is_allowed_at(dirfd, path)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(int, const char *, int) = sym("unlinkat");
  return real(dirfd, path, flags);
}

int remove(const char *path) {
  if (!is_allowed_path(path)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(const char *) = sym("remove");
  return real(path);
}

int rename(const char *oldp, const char *newp) {
  if (!is_allowed_path(oldp) || !is_allowed_path(newp)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(const char *, const char *) = sym("rename");
  return real(oldp, newp);
}

int renameat(int olddirfd, const char *oldp, int newdirfd, const char *newp) {
  if (!is_allowed_at(olddirfd, oldp) || !is_allowed_at(newdirfd, newp)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(int, const char *, int, const char *) = sym("renameat");
  return real(olddirfd, oldp, newdirfd, newp);
}

int renameat2(int olddirfd, const char *oldp, int newdirfd, const char *newp, unsigned int flags) {
  if (!is_allowed_at(olddirfd, oldp) || !is_allowed_at(newdirfd, newp)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(int, const char *, int, const char *, unsigned int) = sym("renameat2");
  return real(olddirfd, oldp, newdirfd, newp, flags);
}

int truncate(const char *path, off_t length) {
  if (!is_allowed_path(path)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(const char *, off_t) = sym("truncate");
  return real(path, length);
}

int truncate64(const char *path, off64_t length) {
  if (!is_allowed_path(path)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(const char *, off64_t) = sym("truncate64");
  return real(path, length);
}

int symlink(const char *target, const char *linkpath) {
  if (!is_allowed_path(linkpath)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(const char *, const char *) = sym("symlink");
  return real(target, linkpath);
}

int link(const char *oldp, const char *newp) {
  if (!is_allowed_path(newp)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(const char *, const char *) = sym("link");
  return real(oldp, newp);
}

int mknod(const char *path, mode_t mode, dev_t dev) {
  if (!is_allowed_path(path)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(const char *, mode_t, dev_t) = sym("mknod");
  return real(path, mode, dev);
}

int mknodat(int dirfd, const char *path, mode_t mode, dev_t dev) {
  if (!is_allowed_at(dirfd, path)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(int, const char *, mode_t, dev_t) = sym("mknodat");
  return real(dirfd, path, mode, dev);
}

int chmod(const char *path, mode_t mode) {
  if (!is_allowed_path(path)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(const char *, mode_t) = sym("chmod");
  return real(path, mode);
}

int fchmodat(int dirfd, const char *path, mode_t mode, int flags) {
  if (!is_allowed_at(dirfd, path)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(int, const char *, mode_t, int) = sym("fchmodat");
  return real(dirfd, path, mode, flags);
}

int chown(const char *path, uid_t owner, gid_t group) {
  if (!is_allowed_path(path)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(const char *, uid_t, gid_t) = sym("chown");
  return real(path, owner, group);
}

int fchownat(int dirfd, const char *path, uid_t owner, gid_t group, int flags) {
  if (!is_allowed_at(dirfd, path)) {
    errno = EROFS;
    return -1;
  }
  int (*real)(int, const char *, uid_t, gid_t, int) = sym("fchownat");
  return real(dirfd, path, owner, group, flags);
}
