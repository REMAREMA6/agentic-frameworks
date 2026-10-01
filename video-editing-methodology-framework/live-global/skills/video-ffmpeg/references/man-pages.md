# Man pages — ffmpeg(1) and ffprobe(1), local build 6.1.1

Source: the man pages shipped with the installed engine binaries.
- /usr/share/man/man1/ffmpeg.1.gz  (rendered from the installed `ffmpeg 6.1.1-3ubuntu5`)
- /usr/share/man/man1/ffprobe.1.gz (rendered from the installed `ffprobe 6.1.1-3ubuntu5`)

Captured as-is from the local man pages (the definitely-installed version), with the
sections relevant to an editing agent's operations: probe, cut, concat, seeking,
encode, stream copy vs re-encode. Together with official-docs.md (from ffmpeg.org) and
ffmpeg-wiki.md (from the FFmpeg wiki), these give three independent references for the
same operations.

---

## ffmpeg(1)

### NAME

ffmpeg - ffmpeg media converter

### SYNOPSIS

       ffmpeg [global_options] {[input_file_options] -i input_url} ...
       {[output_file_options] output_url} ...

### DESCRIPTION

ffmpeg is a universal media converter. It can read a wide variety of
inputs - including live grabbing/recording devices - filter, and transcode them
into a plethora of output formats.

ffmpeg reads from an arbitrary number of inputs (which can be regular files, pipes,
network streams, grabbing devices, etc.), specified by the "-i" option, and writes
to an arbitrary number of outputs, which are specified by a plain output url.
Anything found on the command line which cannot be interpreted as an option is
considered to be an output url.

Each input or output can, in principle, contain any number of elementary streams of
different types (video/audio/subtitle/attachment/data), though the allowed stream
counts and/or types may be limited by the container format. Selecting which streams
from which inputs will go into which output is either done automatically or with the
"-map" option (see the Stream selection chapter).

To refer to inputs/outputs in options, you must use their indices (0-based). E.g. the
first input is 0, the second is 1, etc. Similarly, streams within an input/output are
referred to by their indices. E.g. 2:3 refers to the fourth stream in the third input
or output. Also see the Stream specifiers chapter.

As a general rule, options are applied to the next specified file. Therefore, order is
important, and you can have the same option on the command line multiple times. Each
occurrence is then applied to the next input or output file. Exceptions from this
rule are the global options (e.g. verbosity level), which should be specified first.

Do not mix input and output files – first specify all input files, then all output
files. Also do not mix options which belong to different files. All options apply
ONLY to the next input or output file and are reset between files.

### Stream copy (concept)

Stream copy is a mode selected by supplying the "copy" parameter to the "-codec"
option. It makes ffmpeg omit the decoding and encoding step for the specified
stream, so it does only demuxing and muxing. It is useful for changing the container
format or modifying container-level metadata. The diagram above will, in this case,
simplify to this:

```
   ________               ___________                ________
  |        |  demuxer    | encoded |     muxer      |        |
  | input  | ----------> | data    | ------------>  | output |
  | file   |             | packets |                | file   |
  |________|             |_________|                |________|
```

Since there is no decoding or encoding, it is very fast and there is no quality loss.
However, it might not work in some cases because of many factors. Applying filters is
obviously also impossible, since filters work on uncompressed data.

### OPTIONS (task-relevant entries)

#### -i url (input)

input file url

#### -stream_loop number (input)

Set number of times input stream shall be looped. Loop 0 means no loop, loop -1 means
infinite loop.

#### -c[:stream_specifier] codec (input/output,per-stream)

-codec[:stream_specifier] codec (input/output,per-stream)

Select an encoder (when used before an output file) or a decoder (when used before an
input file) for one or more streams. codec is the name of a decoder/encoder or a
special value "copy" (output only) to indicate that the stream is not to be
re-encoded.

For example

```
ffmpeg -i INPUT -map 0 -c:v libx264 -c:a copy OUTPUT
```

encodes all video streams with libx264 and copies all audio streams.

For each stream, the last matching "c" option is applied, so

```
ffmpeg -i INPUT -map 0 -c copy -c:v:1 libx264 -c:a:137 libvorbis OUTPUT
```

will copy all the streams except the second video, which will be encoded with libx264,
and the 138th audio, which will be encoded with libvorbis.

#### -t duration (input/output)

When used as an input option (before "-i"), limit the duration of data read from the
input file.

When used as an output option (before an output url), stop writing the output after
its duration reaches duration.

duration must be a time duration specification, see the Time duration section in the
ffmpeg-utils(1) manual.

-to and -t are mutually exclusive and -t has priority.

#### -to position (input/output)

Stop writing the output or reading the input at position. position must be a time
duration specification, see the Time duration section in the ffmpeg-utils(1) manual.

-to and -t are mutually exclusive and -t has priority.

#### -fs limit_size (output)

Set the file size limit, expressed in bytes. No further chunk of bytes is written
after the limit is exceeded. The size of the output file is slightly more than the
requested file size.

#### -ss position (input/output)

When used as an input option (before "-i"), seeks in this input file to position.
Note that in most formats it is not possible to seek exactly, so ffmpeg will seek to
the closest seek point before position. When transcoding and -accurate_seek is
enabled (the default), this extra segment between the seek point and position will be
decoded and discarded. When doing stream copy or when -noaccurate_seek is used, it
will be preserved.

When used as an output option (before an output url), decodes but discards input until
the timestamps reach position.

position must be a time duration specification, see the Time duration section in the
ffmpeg-utils(1) manual.

#### -sseof position (input)

Like the "-ss" option but relative to the "end of file". That is negative values are
earlier in the file, 0 is at EOF.

#### -accurate_seek (input)

This option enables or disables accurate seeking in input files with the "-ss" option.
It is enabled by default, so seeking is accurate when transcoding. Use
"-noaccurate_seek" to disable it, which may be useful e.g. when copying some streams
and transcoding the others.

#### -seek_timestamp (input)

This option enables or disables seeking by timestamp in input files with the "-ss"
option. It is disabled by default. If enabled, the argument to the "-ss" option is
considered an actual timestamp, and is not offset by the start time of the file. This
matters only for files which do not start from timestamp 0, such as transport
streams.

#### -map [-]input_file_id[:stream_specifier][?] | [linklabel] (output)

Create one or more streams in the output file. This option has two forms for
specifying the data source(s): the first selects one or more streams from some input
file (specified with "-i"), the second takes an output from some complex filtergraph
(specified with "-filter_complex" or "-filter_complex_script").

In the first form, an output stream is created for every stream from the input file
with the index input_file_id. If stream_specifier is given, only those streams that
match the specifier are used (see the Stream specifiers section for the
stream_specifier syntax).

A "-" character before the stream identifier creates a "negative" mapping. It
disables matching streams from already created mappings.

A trailing "?" after the stream index will allow the map to be...

#### -vn (input/output)

As an input option, blocks all video streams of a file from being filtered or being
automatically selected or mapped for any output. See "-discard" option to disable
streams individually.

As an output option, disables video recording i.e. automatic selection or mapping of
any video stream. For full manual control see the "-map" option.

#### -vcodec codec (output)

Set the video codec. This is an alias for "-codec:v".

#### -an (input/output)

As an input option, blocks all audio streams of a file from being filtered or being
automatically selected or mapped for any output. See "-discard" option to disable
streams individually.

As an output option, disables audio recording i.e. automatic selection or mapping of
any audio stream. For full manual control see the "-map" option.

#### -acodec codec (input/output)

Set the audio codec. This is an alias for "-codec:a".

#### -qscale[:stream_specifier] q (output,per-stream)

Use fixed quality scale (VBR). The meaning of q/qscale is codec-dependent. If qscale
is used without a stream_specifier then it applies only to the video stream, this is
to maintain compatibility with previous behavior and as specifying the same codec
specific value to 2 different codecs that is audio and video generally is not what is
intended when no stream_specifier is used.

#### -filter[:stream_specifier] filtergraph (output,per-stream)

Create the filtergraph specified by filtergraph and use it to filter the stream.

filtergraph is a description of the filtergraph to apply to the stream, and must have
a single input and a single output of the same type of the stream. In the filtergraph,
the input is associated to the label "in", and the output to the label "out". See the
ffmpeg-filters manual for more information about the filtergraph syntax.

See the "-filter_complex" option if you want to create filtergraphs with multiple
inputs and/or outputs.

#### -r[:stream_specifier] fps (input/output,per-stream)

Set frame rate (Hz value, fraction or abbreviation).

As an input option, ignore any timestamps stored in the file and instead generate
timestamps assuming constant frame rate fps. This is not the same as the "-framerate"
option used for some input formats like image2 or v4l2 (it used to be the same in
older versions of FFmpeg). If in doubt use "-framerate" instead of the input option
"-r".

As an output option:

video encoding - Duplicate or drop frames right before encoding them to achieve
constant output frame rate fps.

video streamcopy - Indicate to the muxer that fps is the stream frame rate. No data
is dropped or duplicated in this case. This may produce invalid files if fps does not
match the actual stream frame rate as determined by packet timestamps. See also the
setts bitstream filter.

#### -s[:stream_specifier] size (input/output,per-stream)

Set frame size.

As an input option, this is a shortcut for the "video_size" private option,
recognized by some demuxers for which the frame size is either not stored in the file
or is configurable - e.g. raw video or video grabbers.

As an output option, this inserts the scale video filter to the end of the
corresponding filtergraph. Please use the scale filter directly to insert it at the
beginning or some other place.

The format is 'wxh' (default - same as source).

#### -ar[:stream_specifier] freq (input/output,per-stream)

Set the audio sampling frequency. For output streams it is set by default to the
frequency of the corresponding input stream. For input streams this option only makes
sense for audio grabbing devices and raw demuxers and is mapped to the corresponding
demuxer options.

#### -ac[:stream_specifier] channels (input/output,per-stream)

Set the number of audio channels. For output streams it is set by default to the
number of input audio channels. For input streams this option only makes sense for
audio grabbing devices and raw demuxers and is mapped to the corresponding demuxer
options.

---

## ffprobe(1)

### NAME

ffprobe - ffprobe media prober

### SYNOPSIS

       ffprobe [options] input_url

### DESCRIPTION

ffprobe gathers information from multimedia streams and prints it in human- and
machine-readable fashion.

For example it can be used to check the format of the container used by a multimedia
stream and the format and type of each media stream contained in it.

If a url is specified in input, ffprobe will try to open and probe the url content.
If the url cannot be opened or recognized as a multimedia file, a positive exit code
is returned.

If no output is specified as output with "o" ffprobe will write to stdout.

ffprobe may be employed both as a standalone application or in combination with a
textual filter, which may perform more sophisticated processing, e.g. statistical
processing or plotting.

Options are used to list some of the formats supported by ffprobe or for specifying
which information to display, and for setting how ffprobe will show it.

ffprobe output is designed to be easily parsable by a textual filter, and consists of
one or more sections of a form defined by the selected writer, which is specified by
the "output_format" option.

Sections may contain other nested sections, and are identified by a name (which may
be shared by other sections), and an unique name. See the output of "sections".

Metadata tags stored in the container or in the streams are recognized and printed in
the corresponding "FORMAT", "STREAM", "STREAM_GROUP_STREAM" or "PROGRAM_STREAM"
section.

### OPTIONS (task-relevant entries)

#### -f format

Force format to use.

#### -unit

Show the unit of the displayed values.

#### -prefix

Use SI prefixes for the displayed values. Unless the "-byte_binary_prefix" option is
used all the prefixes are decimal.

#### -byte_binary_prefix

Force the use of binary prefixes for byte values.

#### -sexagesimal

Use sexagesimal format HH:MM:SS.MICROSECONDS for time values.

#### -pretty

Prettify the format of the displayed values, it corresponds to the options "-unit
-prefix -byte_binary_prefix -sexagesimal".

#### -output_format, -of, -print_format writer_name[=writer_options]

Set the output printing format.

writer_name specifies the name of the writer, and writer_options specifies the
options to be passed to the writer.

For example for printing the output in JSON format, specify:

```
-output_format json
```

For more details on the available output printing formats, see the Writers section
below.

#### -sections

Print sections structure and section information, and exit. The output is not meant
to be parsed by a machine.

#### -select_streams stream_specifier

Select only the streams specified by stream_specifier. This option affects only the
options related to streams (e.g. "show_streams", "show_packets", etc.).

For example to show only audio streams, you can use the command:

```
ffprobe -show_streams -select_streams a INPUT
```

To show only video packets belonging to the video stream with index 1:

```
ffprobe -show_packets -select_streams v:1 INPUT
```

#### -show_data

Show payload data, as a hexadecimal and ASCII dump. Coupled with -show_packets, it
will dump the packets' data. Coupled with -show_streams, it will dump the codec
extradata.

The dump is printed as the "data" field. It may contain newlines.

#### -show_data_hash algorithm

Show a hash of payload data, for packets with -show_packets and for codec extradata
with -show_streams.

#### -show_error

Show information about the error found when trying to probe the input.

The error information is printed within a section with name "ERROR".

#### -show_format

Show information about the container format of the input multimedia stream.

All the container format information is printed within a section with name "FORMAT".

#### -show_format_entry name

Show an entry from the "FORMAT" section of the container format information.

#### -show_entries section_entries

Set list of entries to show.

Entries are specified according to the following syntax. section_entries contains a
list of section entries separated by ":". Each section entry is composed by a section
name (or unique name), optionally followed by a list of entries local to that
section, separated by ",".

If section name is specified but is followed by no "=", all entries are printed to
output, together with all the contained sections. Otherwise only the entries
specified in the local section entries list are printed. In particular, if "=" is
specified but the list of local entries is empty, then no entries will be shown for
that section.

Note that the order of specification of the local section entries is not honored in
the output, and the usual display order will be retained.

For example, to show only the index and type of each stream, and the PTS time,
duration time, and stream index of the packets, you can specify the argument:

```
packet=pts_time,duration_time,stream_index : stream=index,codec_type
```

To show all the entries in the section "format", but only the codec type in the
section "stream", specify the argument:

```
format : stream=codec_type
```

To show all the tags in the stream and format sections:

```
stream_tags : format_tags
```

To show only the title tag (if available) in the stream sections:

```
stream_tags=title
```

#### -show_packets

Show information about each packet contained in the input multimedia stream.

The information for each single packet is printed within a dedicated section with
name "PACKET".

#### -show_frames

Show information about each frame and subtitle contained in the input multimedia
stream.

The information for each single frame is printed within a dedicated section with
name "FRAME" or "SUBTITLE".

#### -show_log loglevel

Show logging information from the decoder about each frame according to the value
set in loglevel, (see "-loglevel"). This option requires "-show_frames".

The information for each log message is printed within a dedicated section with
name "LOG".

#### -show_streams

Show information about each media stream contained in the input multimedia stream.

Each media stream information is printed within a dedicated section with name
"STREAM".

#### -show_programs

Show information about programs and their streams contained in the input multimedia
stream.

Each media stream information is printed within a dedicated section with name
"PROGRAM_STREAM".

#### -show_chapters

Show information about chapters stored in the format.

Each chapter is printed within a dedicated section with name "CHAPTER".

#### -show_private_data, -private

Show private data, which is data that is specific to a given format or codec. It may
need to be enabled, for example, to see some metadata.