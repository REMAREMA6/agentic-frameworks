# Official docs — Remotion

Source: the Remotion docs site, captured as-is from the live pages (relevant sections
for an editing agent that renders compositions with Remotion).
- https://www.remotion.dev/docs/the-fundamentals
- https://www.remotion.dev/docs/composition (the canonical <Composition> API page; the
  guessed /docs/remotion-composition URL 404s at capture time)
- https://www.remotion.dev/docs/render
- https://www.remotion.dev/docs/still
- https://www.remotion.dev/docs/bundle
- https://www.remotion.dev/docs/cli
- https://www.remotion.dev/docs/ssr
- https://www.remotion.dev/docs/get-compositions

Installed version referenced by the code in the consumer project: Remotion `4.0.495`
(`remotion` and `@remotion/cli` in the consumer project the agent is pointed at).

---

## The fundamentals

### React components

The idea of Remotion is to give you a frame number and a blank canvas, to which you can
render anything you want using React. This is an example React component that renders
the current frame as text:

```
import { AbsoluteFill, useCurrentFrame } from "remotion";

export const MyComposition = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        fontSize: 100,
        backgroundColor: "white",
      }}
    >
      The current frame is {frame}.
    </AbsoluteFill>
  );
};
```

A video is a function of images over time. If you change content every frame, you'll end
up with an animation.

### Video properties

A video has 4 properties:

- width in pixels.
- height in pixels.
- durationInFrames: the total number of frames in the video.
- fps: framerate of the video.

You can obtain these values from the `useVideoConfig()` hook:

```
import { AbsoluteFill, useVideoConfig } from 'remotion';

export const MyComposition = () => {
  const {fps, durationInFrames, width, height} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: 60,
        backgroundColor: 'white',
      }}
    >
      This {width}x{height}px video is {durationInFrames / fps} seconds long.
    </AbsoluteFill>
  );
};
```

note: A video's first frame is 0 and its last frame is durationInFrames - 1.

### Compositions

A composition is the combination of a React component and video metadata.

By rendering a `<Composition>` component in src/Root.tsx, you can register a renderable
video and make it visible in the Remotion sidebar.

```
src/Root.tsx

export const RemotionRoot = () => {
  return (
    <Composition
      id="MyComposition"
      durationInFrames={150}
      fps={30}
      width={1920}
      height={1080}
      component={MyComposition}
    />
  );
};
```

note: You can register multiple compositions in src/Root.tsx by wrapping them in a
React Fragment: `<><Composition/><Composition/></>`. See also: How to combine
compositions?

---

## <Composition>

This is the component to use to register a video to make it renderable and make it
show up in the sidebar of the Remotion development interface.

A composition represents the video you want to create, as a collection of clips (for
example, several `<Sequence>`) that will play back to back to form your video.

```
src/Root.tsx

import {Composition} from 'remotion';

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        component={Component}
        durationInFrames={300}
        width={1080}
        height={1080}
        fps={30}
        id="test-render"
        defaultProps={{}}
      />
      {/* Additional compositions can be rendered */}
    </>
  );
};
```

A `<Composition />` should be placed within a fragment of the root component (which is
registered using `registerRoot()`). The component takes the following props:

### id

ID of the composition, as shown in the sidebar and also a unique identifier of the
composition that you need to specify if you want to render it. The ID can only contain
letters, numbers and -.

### fps

At how many frames the composition should be rendered.

### durationInFrames

How many frames the composition should be long.

### height

Height of the composition in pixels.

### width

Width of the composition in pixels.

### component or lazyComponent

Pass the component in directly or pass a function that returns a dynamic import.
Passing neither or both of the props is an error.

note: If you use lazyComponent, Remotion will use React Suspense to load the component.
Components will be compiled by Webpack as they are needed, which will reduce startup
time of Remotion. If you use lazyComponent, you need to use a default export for your
component. This is a restriction of React Suspense.

### defaultProps?

Give your component default props. Default props can be overriden using the Props
editor and with Input Props.

Since v4.0.516, the Studio infers basic Props editor controls from the values in
defaultProps. A schema is not required.

Props must be an object that contains only pure JSON-serializable values.
Functions, classes, and other non-serializable values will be lost while rendering.
(This restriction does not apply to the `<Player>`, where you are allowed to pass
functions as props.)

You may in addition use Date, Map, Set and `staticFile()` in your default props and
Remotion will guarantee the proper serialization.

note: Type your components using the `React.FC<{}>` type and the defaultProps prop
will be typesafe.

note: Passing huge objects to defaultProps can be slow. Learn how to avoid it.

note: Use a type, not an interface to type your defaultProps. Learn why.

### calculateMetadata

See: calculateMetadata()

### schema?

Pass a top-level z.object() schema which your default props must satisfy. The schema
validates the props and customizes their visual editing controls.

If omitted, the Studio infers basic controls from defaultProps. An explicit schema
takes precedence over the inferred controls. See: Define a schema.

### Organize compositions using folders

You can use the `<Folder />` component to organize your compositions in the sidebar.

```
import {Composition, Folder} from 'remotion';

export const Video = () => {
  return (
    <>
      <Folder name="Visuals">
        <Composition id="CompInFolder" durationInFrames={100} fps={30} width={1080} height={1080} component={Component} />
      </Folder>
      <Composition id="CompOutsideFolder" durationInFrames={100} fps={30} width={1080} height={1080} component={Component} />
    </>
  );
};
```

---

## Render your video

There are various ways to render your video.

### Remotion Studio

To render a video, click the "Render" button. Choose your preferred settings, then
confirm using the Render video button.

It's possible to deploy the Remotion Studio onto a long-running server in the cloud,
which can then be accessed by your non-technical team members using just a URL. Check
out the Deploy the Remotion Studio guide to learn how to do this.

### CLI

Render a video using the `render` CLI command:

```
npx remotion render HelloWorld
```

Modify the composition ID to select a different video to render, or add an output path
at the end if you want to override the default.

You can leave out the composition name and a picker will be shown:

```
npx remotion render
```

### SSR

Remotion has a full-featured server-side rendering API. Read more about it on the
server-side rendering API.

Example command:

```
npx remotion render --codec=vp8 HelloWorld out/video.webm
```

---

## <Still>

A `<Still />` is a single-frame `<Composition />`. It is a convenient way to define a
composition that renders an image rather than a video.

The `<Still />` component has the same API as the `<Composition />` component, except
that it's not necessary to pass durationInFrames and fps.

```
import {Composition, Still} from 'remotion';
import {MyComp} from './MyComp';

export const MyVideo = () => {
  return (
    <>
      <Composition id="my-video" component={MyComp} width={1080} height={1080} fps={30} durationInFrames={3 * 30} />
      <Still id="my-image" component={MyComp} width={1080} height={1080} />
    </>
  );
};
```

---

## bundle()

Part of the @remotion/bundler package.

Bundles a Remotion project using Webpack, or Rspack if enabled, and prepares it for
rendering using `renderMedia()`. See a full server-side rendering example.

You only need to call this function when the source code changes. You can render
multiple videos from the same bundle and parametrize them using input props.

Calling `bundle()` for every video that you render is an anti-pattern.

`bundle()` cannot be called in a serverless function, see: Calling bundle() in bundled
code.

### Example

```
const serveUrl = await bundle({
  entryPoint: path.join(process.cwd(), './src/index.ts'),
  // If you have a bundler override in remotion.config.ts, pass it here as well.
  webpackOverride: (config) => config,
});
```

### Arguments

- entryPoint — A string containing an absolute path of the entry point of a Remotion
  project. In most Remotion projects created with the template, the entry point is
  located at src/index.ts.
- onProgress? — A callback function (receives 0–100) notifying about the bundling
  progress.
- webpackOverride? — A function to override the Webpack config reducer-style. It is not
  called if `rspack` is true.
- bundlerOverride? (v4.0.498) — A function that overrides configuration shared by
  Webpack and Rspack. The second argument identifies the selected bundler.
- rspackOverride? (v4.0.498) — A function to override the Rspack config reducer-style.
  It is only called if `rspack` is true.
- outDir? — Specify a desired output directory. If not passed, the bundle will be
  created in a temporary directory.
- rspack? — Whether to use Rspack instead of Webpack as the bundler. Default false.
- publicPath? — The path of the URL where the bundle is going to be hosted. By default
  it is `./`, making the bundle relocatable. From v4.0.497, the default `./` makes the
  bundle relocatable. Earlier versions defaulted to `/`. Pass `/` to retain an
  origin-root URL.
- rootDir? (v3.1.6) — The directory in which the Remotion project is rooted. Should be
  set to the directory that contains the package.json which installs Remotion. By
  default, it is the current working directory.
- publicDir? (v3.2.13) — Define the location of the public/ directory. If not defined,
  Remotion assumes the `public` folder in your Remotion root.

### Return value

A promise which will resolve into a string specifying the output directory.

Pass this directory to `deploySiteFromBundle()` to upload it to Remotion Lambda
without bundling again.

---

## Command line reference (@remotion/cli)

You can run the CLI by installing `@remotion/cli` and running:

- `npx remotion` inside a npm project
- `yarn remotion` inside a Yarn project
- `pnpm exec remotion` inside a pnpm project.
- `bunx remotion` inside a Bun project

For brevity, in the documentation we always say `npx remotion`.

Inside an npm script, you don't need the npx prefix:

```
package.json
{
  "scripts": {
    "render": "remotion render"
  }
}
```

### Commands

The following commands are available - you can always run them using `npx remotion` or
even without the npx prefix if you put the command inside an npm script.

- `studio` — Start the Remotion Studio
- `render` — Render video or audio
- `still` — Render a still image
- `compositions` — List available compositions
- `lambda` — Control Remotion Lambda
- `bundle` — Create a Remotion Bundle
- `browser` — Ensure Remotion has a browser to use
- `cloudrun` — Control Remotion Cloud Run
- `benchmark` — Measure and optimize render time
- `skills` — Install or update skills
- `versions` — List and validate Remotion package versions
- `upgrade` — Upgrade to a newer version
- `add` — Add Remotion packages with matching version
- `gpu` — Print information about Chrome's usage of the GPU
- `ffmpeg` — Execute an ffmpeg command
- `ffprobe` — Execute an ffprobe command
- `help` — Show CLI commands

### Example command

```
npx remotion render --codec=vp8 HelloWorld out/video.webm
```

---

## Server-Side Rendering

Remotion's rendering engine is built with Node.JS, which makes it easy to render a
video in the cloud.

See the Comparison of SSR options to help you decide which option is best for you.

### Render a video using Node.js APIs

We provide a set of APIs to render videos using Node.js and Bun.

### Render using GitHub Actions

You can render a video on GitHub actions. The following workflow assumes a composition
ID of MyComp:

```
name: Render video
on:
  workflow_dispatch:
jobs:
  render:
    name: Render video
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@main
      - uses: actions/setup-node@main
      - run: npm i
      - run: npx remotion render MyComp out/video.mp4
      - uses: actions/upload-artifact@v4
        with:
          name: out.mp4
          path: out/video.mp4
```

### API reference

- `getCompositions()` — List available compositions
- `selectComposition()` — Get a composition
- `renderMedia()` — Render a video or audio
- `renderFrames()` — Render a series of images
- `renderStill()` — Render a single image
- `stitchFramesToVideo()` — Turn images into a video
- `openBrowser()` — Open a Chrome browser to reuse across renders
- `ensureBrowser()` — Open a Chrome browser to reuse across renders
- `makeCancelSignal()` — Create token to later cancel a render
- `getVideoMetadata()` — Get metadata from a video file in Node.js
- `getSilentParts()` — Obtain silent portions of a video or audio
- `combineChunks()` — Combine chunks of partial renders
- `ensureFfmpeg()` — Check for ffmpeg binary and install if not existing
- `ensureFfprobe()` — Check for ffprobe binary and install if not existing
- `getCanExtractFramesFast()` — Probes for fast extraction for `<OffthreadVideo>`

---

## getCompositions()

Part of the @remotion/renderer package.

Gets a list of compositions defined in a Remotion project based on a Remotion Bundle by
evaluating the Remotion Root.

For every compositions their `calculateMetadata()` function is evaluated. If you just
want to evaluate one composition that you want to render, use `selectComposition()`.

The options object signature is available from v4.0.497 and is the only signature in
Remotion 5.0:

```
import {bundle} from '@remotion/bundler';
import {getCompositions} from '@remotion/renderer';

const bundled = await bundle({entryPoint: resolve('./src/index.ts')});

const compositions = await getCompositions({
  serveUrl: bundled,
  inputProps: {},
});
```

Use the positional signature for versions below v4.0.497. It remains supported through
Remotion v4.

### Arguments

An object with the following properties:

- serveUrl — A string pointing to a Remotion Bundle generated by bundle() or a URL that
  hosts the bundled Remotion project.
- inputProps — Optional in v4.x, required from v5.0. Input Props to pass to the
  selected composition of your video. Must be a JSON object. From the root component
  the props can be read using `getInputProps()`. You may transform input props using
  `calculateMetadata()`.
- puppeteerInstance? (v3.0.0) — An already open Browser instance. Use `openBrowser()` to
  create a new instance. Reusing a browser across multiple calls speeds up rendering.
  Despite the name, not actually compatible with puppeteer, only with `openBrowser()`.
- browserExecutable? (v2.3.1) — Absolute path of the browser executable. By default
  Remotion will try to detect it automatically and download one if none is available.
  If puppeteerInstance is defined, it will take precedence over browserExecutable.
- timeoutInMilliseconds? (v2.6.3) — How long one frame may take to resolve all
  delayRender() calls before the render times out and fails. Default: 30000.
- port? — Prefer a specific port used to serve the Remotion project. If not specified,
  a random port will be used.
- logLevel? (v4.0.0) — One of trace, verbose, info, warn, error. Default info.
- chromiumOptions? (v2.6.5) — Allows you to set certain Chromium / Google Chrome flags.
- offthreadVideoCacheSizeInBytes? (v4.0.23) — Cache size for `<OffthreadVideo>` frames.
  Default is null, corresponding to half of the system memory available. The higher it
  is, the faster the render, but the more memory used.
- mediaCacheSizeInBytes? (v4.0.352) — Memory budget for decoded media cached by
  `<Video>` and `<Audio>` from @remotion/media, in bytes. Default is half of the
  available system memory.
- offthreadVideoThreads? (v4.0.261) — The number of threads that `<OffthreadVideo>` can
  start to extract frames. Default 2. Increase carefully; too many threads may cause
  instability.
- binariesDirectory? (v4.0.120) — Where the platform-specific binaries and libraries
  Remotion needs are located (ffmpeg/ffprobe binary, a Rust binary, shared libraries).
  Default null: the platform-specific package at node_modules/@remotion/compositor-*.
- onBrowserDownload? (v4.0.137) — Called when no compatible local browser is detected
  and the API needs to download a browser.
- chromeMode? (v4.0.248) — One of headless-shell, chrome-for-testing. Default
  headless-shell. Use chrome-for-testing to take advantage of GPU drivers on Linux.
- ffmpegExecutable — removed in v4.0. An absolute path overriding the ffmpeg executable.
- ffprobeExecutable (v3.0.17) — removed in v4.0. An absolute path overriding the
  ffprobe executable.

### Return value

Returns a promise that resolves to an array of available compositions.

Migrate to the options object signature before upgrading to Remotion 5.0.