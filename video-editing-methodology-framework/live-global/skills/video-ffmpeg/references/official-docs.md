# Official docs — ffmpeg(1) and ffprobe(1)

Source: FFmpeg official documentation.
- https://ffmpeg.org/ffmpeg.html (ffmpeg(1) manual)
- https://ffmpeg.org/ffprobe.html (ffprobe(1) manual)
Captured as-is from the live pages; sections below are the ones relevant to the
operations an editing agent performs (probe, cut, concat, seeking, encode,
stream copy vs re-encode). Version of the installed build: 6.1.1-3ubuntu5.

---

## ffmpeg(1)

### 1 Synopsis

ffmpeg [global_options] {[input_file_options] -i input_url} ... {[output_file_options] output_url} ...

### 2 Description

ffmpeg is a universal media converter. It can read a wide variety of
inputs - including live grabbing/recording devices - filter, and transcode them
into a plethora of output formats.

ffmpeg reads from an arbitrary number of inputs (which can be regular
files, pipes, network streams, grabbing devices, etc.), specified by the
-i option, and writes to an arbitrary number of outputs, which are
specified by a plain output url. Anything found on the command line which cannot
be interpreted as an option is considered to be an output url.

Each input or output can, in principle, contain any number of elementary streams
of different types (video/audio/subtitle/attachment/data), though the allowed
stream counts and/or types may be limited by the container format. Selecting
which streams from which inputs will go into which output is either done
automatically or with the -map option (see the Stream selection
chapter).

To refer to inputs/outputs in options, you must use their indices (0-based).
E.g. the first input is 0, the second is 1, etc. Similarly,
streams within an input/output are referred to by their indices. E.g. 2:3
refers to the fourth stream in the third input or output. Also see the
Stream specifiers chapter.

As a general rule, options are applied to the next specified
file. Therefore, order is important, and you can have the same
option on the command line multiple times. Each occurrence is
then applied to the next input or output file.
Exceptions from this rule are the global options (e.g. verbosity level),
which should be specified first.

Do not mix input and output files – first specify all input files, then all
output files. Also do not mix options which belong to different files. All
options apply ONLY to the next input or output file and are reset between files.

Some simple examples follow.

- Convert an input media file to a different format, by re-encoding media streams:

```
ffmpeg -i input.avi output.mp4

```

- Set the video bitrate of the output file to 64 kbit/s:

```
ffmpeg -i input.avi -b:v 64k -bufsize 64k output.mp4

```

- Force the frame rate of the output file to 24 fps:

```
ffmpeg -i input.avi -r 24 output.mp4

```

- Force the frame rate of the input file (valid for raw formats only) to 1 fps and
the frame rate of the output file to 24 fps:

```
ffmpeg -r 1 -i input.m2v -r 24 output.mp4

```

The format option may be needed for raw input files.

### 3.1 Streamcopy

The simplest pipeline in ffmpeg is single-stream
streamcopy, that is copying one input elementary stream's packets
without decoding, filtering, or encoding them. As an example, consider an input
file called INPUT.mkv with 3 elementary streams, from which we take the
second and write it to file OUTPUT.mp4. A schematic representation of
such a pipeline looks like this:

```
┌──────────┬─────────────────────┐
│ demuxer │ │ unused
╞══════════╡ elementary stream 0 ├────────╳
│ │ │
│INPUT.mkv ├─────────────────────┤ ┌──────────────────────┬───────────┐
│ │ │ packets │ │ muxer │
│ │ elementary stream 1 ├─────────►│ elementary stream 0 ╞═══════════╡
│ │ │ │ │OUTPUT.mp4 │
│ ├─────────────────────┤ └──────────────────────┴───────────┘
│ │ │ unused
│ │ elementary stream 2 ├────────╳
│ │ │
└──────────┴─────────────────────┘

```

The above pipeline can be constructed with the following commandline:

```
ffmpeg -i INPUT.mkv -map 0:1 -c copy OUTPUT.mp4

```

In this commandline

- there is a single input INPUT.mkv;

- there are no input options for this input;

- there is a single output OUTPUT.mp4;

- there are two output options for this output:

- -map 0:1 selects the input stream to be used - from input with index 0
(i.e. the first one) the stream with index 1 (i.e. the second one);

- -c copy selects the copy encoder, i.e. streamcopy with no decoding
or encoding.

Streamcopy is useful for changing the elementary stream count, container format,
or modifying container-level metadata. Since there is no decoding or encoding,
it is very fast and there is no quality loss. However, it might not work in some
cases because of a variety of factors (e.g. certain information required by the
target container is not available in the source). Applying filters is obviously
also impossible, since filters work on decoded frames.

More complex streamcopy scenarios can be constructed - e.g. combining streams
from two input files into a single output:

```
ffmpeg -i INPUT0.mkv -i INPUT1.aac -map 0:0 -map 1:0 -c copy OUTPUT.mp4

```

The output -map option is used twice here, creating two streams in the
output file - one fed by the first input and one by the second. The single
instance of the -c option selects streamcopy for both of those streams.
You could also use multiple instances of this option together with
Stream specifiers to apply different values to each stream, as will be
demonstrated in following sections.

A converse scenario is splitting multiple streams from a single input into
multiple outputs:

```
ffmpeg -i INPUT.mkv -map 0:0 -c copy OUTPUT0.mp4 -map 0:1 -c copy OUTPUT1.mp4

```

Note how a separate instance of the -c option is needed for every
output file even though their values are the same. This is because non-global
options (which is most of them) only apply in the context of the file before
which they are placed.

These examples can of course be further generalized into arbitrary remappings
of any number of inputs into any number of outputs.

### 3.2 Transcoding

Transcoding is the process of decoding a stream and then encoding it
again. Since encoding tends to be computationally expensive and in most cases
degrades the stream quality (i.e. it is lossy), you should only transcode
when you need to and perform streamcopy otherwise. Typical reasons to transcode
are:

- applying filters - e.g. resizing, deinterlacing, or overlaying video; resampling
or mixing audio;

- you want to feed the stream to something that cannot decode the original codec.

Note that ffmpeg will transcode all audio, video, and subtitle streams
unless you specify -c copy for them.

Consider an example pipeline that reads an input file with one audio and one
video stream, transcodes the video and copies the audio into a single output
file. This can be schematically represented as follows

```
┌──────────┬─────────────────────┐
│ demuxer │ │ audio packets
╞══════════╡ stream 0 (audio) ├─────────────────────────────────────╮
│ │ │ │
│INPUT.mkv ├─────────────────────┤ video ┌─────────┐ raw │
│ │ │ packets │ video │ video frames │
│ │ stream 1 (video) ├─────────►│ decoder ├──────────────╮ │
│ │ │ │ │ │ │
└──────────┴─────────────────────┘ └─────────┘ │ │
 ▼ ▼
 │ │
┌──────────┬─────────────────────┐ video ┌─────────┐ │ │
│ muxer │ │ packets │ video │ │ │
╞══════════╡ stream 0 (video) │◄─────────┤ encoder ├──────────────╯ │
│ │ │ │(libx264)│ │
│OUTPUT.mp4├─────────────────────┤ └─────────┘ │
│ │ │ │
│ │ stream 1 (audio) │◄────────────────────────────────────╯
│ │ │
└──────────┴─────────────────────┘

```

and implemented with the following commandline:

```
ffmpeg -i INPUT.mkv -map 0:v -map 0:a -c:v libx264 -c:a copy OUTPUT.mp4

```

Note how it uses stream specifiers :v and :a to select input
streams and apply different values of the -c option to them; see the
Stream specifiers section for more details.

### 3.3 Filtering

When transcoding, audio and video streams can be filtered before encoding, with
either a simple or complex filtergraph.

#### 3.3.1 Simple filtergraphs

Simple filtergraphs are those that have exactly one input and output, both of
the same type (audio or video). They are configured with the per-stream
-filter option (with -vf and -af aliases for
-filter:v (video) and -filter:a (audio) respectively). Note
that simple filtergraphs are tied to their output stream, so e.g. if you have
multiple audio streams, -af will create a separate filtergraph for each
one.

Taking the transcoding example from above, adding filtering (and omitting audio,
for clarity) makes it look like this:

```
┌──────────┬───────────────┐
│ demuxer │ │ ┌─────────┐
╞══════════╡ video stream │ packets │ video │ frames
│INPUT.mkv │ ├─────────►│ decoder ├─────►───╮
│ │ │ └─────────┘ │
└──────────┴───────────────┘ │
 ╭───────────◄───────────╯
 │ ┌────────────────────────┐
 │ │ simple filtergraph │
 │ ╞════════════════════════╡
 │ │ ┌───────┐ ┌───────┐ │
 ╰──►├─►│ yadif ├─►│ scale ├─►├╮
 │ └───────┘ └───────┘ ││
 └────────────────────────┘│
 │
 │
┌──────────┬───────────────┐ video ┌─────────┐ │
│ muxer │ │ packets │ video │ │
╞══════════╡ video stream │◄─────────┤ encoder ├───────◄───────╯
│OUTPUT.mp4│ │ │ │
│ │ │ └─────────┘
└──────────┴───────────────┘

```

#### 3.3.2 Complex filtergraphs

Complex filtergraphs are those which cannot be described as simply a linear
processing chain applied to one stream. This is the case, for example, when the
graph has more than one input and/or output, or when output stream type is
different from input. Complex filtergraphs are configured with the
-filter_complex option. Note that this option is global, since a
complex filtergraph, by its nature, cannot be unambiguously associated with a
single stream or file. Each instance of -filter_complex creates a new
complex filtergraph, and there can be any number of them.

A trivial example of a complex filtergraph is the overlay filter, which
has two video inputs and one video output, containing one video overlaid on top
of the other. Its audio counterpart is the amix filter.

### 4 Stream selection

ffmpeg provides the -map option for manual control of stream selection in each
output file. Users can skip -map and let ffmpeg perform automatic stream selection as
described below. The -vn / -an / -sn / -dn options can be used to skip inclusion of
video, audio, subtitle and data streams respectively, whether manually mapped or automatically
selected, except for those streams which are outputs of complex filtergraphs.

#### 4.1.1 Automatic stream selection

In the absence of any map options for a particular output file, ffmpeg inspects the output
format to check which type of streams can be included in it, viz. video, audio and/or
subtitles. For each acceptable stream type, ffmpeg will pick one stream, when available,
from among all the inputs.

It will select that stream based upon the following criteria:

- for video, it is the stream with the highest resolution,

- for audio, it is the stream with the most channels,

- for subtitles, it is the first subtitle stream found but there's a caveat.
The output format's default subtitle encoder can be either text-based or image-based,
and only a subtitle stream of the same type will be chosen.

In the case where several streams of the same type rate equally, the stream with the lowest
index is chosen.

Data or attachment streams are not automatically selected and can only be included
using -map.

#### 4.1.2 Manual stream selection

When -map is used, only user-mapped streams are included in that output file,
with one possible exception for filtergraph outputs described below.

#### 4.1.3 Complex filtergraphs

If there are any complex filtergraph output streams with unlabeled pads, they will be added
to the first output file. This will lead to a fatal error if the stream type is not supported
by the output format. In the absence of the map option, the inclusion of these streams leads
to the automatic stream selection of their types being skipped. If map options are present,
these filtergraph streams are included in addition to the mapped streams.

Complex filtergraph output streams with labeled pads must be mapped once and exactly once.

#### 4.1.4 Stream handling

Stream handling is independent of stream selection, with an exception for subtitles described
below. Stream handling is set via the -codec option addressed to streams within a
specific output file. In particular, codec options are applied by ffmpeg after the
stream selection process and thus do not influence the latter. If no -codec option is
specified for a stream type, ffmpeg will select the default encoder registered by the output
file muxer.

An exception exists for subtitles. If a subtitle encoder is specified for an output file, the
first subtitle stream found of any type, text or image, will be included. ffmpeg does not validate
if the specified encoder can convert the selected stream or if the converted stream is acceptable
within the output format. This applies generally as well: when the user sets an encoder manually,
the stream selection process cannot check if the encoded stream can be muxed into the output file.
If it cannot, ffmpeg will abort and all output files will fail to be processed.

#### 4.2 Examples

The following examples illustrate the behavior, quirks and limitations of ffmpeg's stream
selection methods.

They assume the following three input files.

```
input file 'A.avi'
 stream 0: video 640x360
 stream 1: audio 2 channels

input file 'B.mp4'
 stream 0: video 1920x1080
 stream 1: audio 2 channels
 stream 2: subtitles (text)
 stream 3: audio 5.1 channels
 stream 4: subtitles (text)

input file 'C.mkv'
 stream 0: video 1280x720
 stream 1: audio 2 channels
 stream 2: subtitles (image)
```

```
ffmpeg -i A.avi -i B.mp4 out1.mkv out2.wav -map 1:a -c:a copy out3.mov
```

There are three output files specified, and for the first two, no -map options
are set, so ffmpeg will select streams for these two files automatically.

out1.mkv is a Matroska container file and accepts video, audio and subtitle streams,
so ffmpeg will try to select one of each type.

For video, it will select stream 0 from B.mp4, which has the highest
resolution among all the input video streams.

For audio, it will select stream 3 from B.mp4, since it has the greatest
number of channels.

For subtitles, it will select stream 2 from B.mp4, which is the first subtitle
stream from among A.avi and B.mp4.

### 5 Options (task-relevant entries)

#### -f fmt (input/output)

Force input or output file format. The format is normally auto detected for input
files and guessed from the file extension for output files, so this option is not
needed in most cases.

#### -i url (input)

input file url

#### -y (global)

Overwrite output files without asking.

#### -n (global)

Do not overwrite output files, and exit immediately if a specified
output file already exists.

#### -stream_loop number (input)

Set number of times input stream shall be looped. Loop 0 means no loop,
loop -1 means infinite loop.

#### -c[:stream_specifier] codec (input/output,per-stream)

-codec[:stream_specifier] codec (input/output,per-stream)

Select an encoder (when used before an output file) or a decoder (when used
before an input file) for one or more streams. codec is the name of a
decoder/encoder or a special value copy (output only) to indicate that
the stream is not to be re-encoded.

For example

```
ffmpeg -i INPUT -map 0 -c:v libx264 -c:a copy OUTPUT

```

encodes all video streams with libx264 and copies all audio streams.

For each stream, the last matching c option is applied, so

```
ffmpeg -i INPUT -map 0 -c copy -c:v:1 libx264 -c:a:137 libvorbis OUTPUT

```

will copy all the streams except the second video, which will be encoded with
libx264, and the 138th audio, which will be encoded with libvorbis.

#### -t duration (input/output)

When used as an input option (before -i), limit the duration of
data read from the input file.

When used as an output option (before an output url), stop writing the
output after its duration reaches duration.

duration must be a time duration specification,
see the Time duration section in the ffmpeg-utils(1) manual.

-to and -t are mutually exclusive and -t has priority.

#### -to position (input/output)

Stop writing the output or reading the input at position.
position must be a time duration specification,
see the Time duration section in the ffmpeg-utils(1) manual.

-to and -t are mutually exclusive and -t has priority.

#### -fs limit_size (output)

Set the file size limit, expressed in bytes. No further chunk of bytes is written
after the limit is exceeded. The size of the output file is slightly more than the
requested file size.

#### -ss position (input/output)

When used as an input option (before -i), seeks in this input file to
position. Note that in most formats it is not possible to seek exactly,
so ffmpeg will seek to the closest seek point before position.
When transcoding and -accurate_seek is enabled (the default), this
extra segment between the seek point and position will be decoded and
discarded. When doing stream copy or when -noaccurate_seek is used, it
will be preserved.

When used as an output option (before an output url), decodes but discards
input until the timestamps reach position.

position must be a time duration specification,
see the Time duration section in the ffmpeg-utils(1) manual.

#### -sseof position (input)

Like -ss but relative to the "end of file". That is negative values are
earlier in the file, positive values are later in the file. If passed, this
option can only be used in conjunction with -i as an input option.

#### -map [-]input_file_id[:stream_specifier][:view_specifier][:?] | [linklabel] (output)

Create one or more streams in the output file. This option has two forms for
specifying the data source(s): the first selects one or more streams from some
input file (specified with -i), the second takes an output from some
complex filtergraph (specified with -filter_complex).

In the first form, an output stream is created for every stream from the input
file with the index input_file_id. If stream_specifier is given,
only those streams that match the specifier are used (see the
Stream specifiers section for the stream_specifier syntax).

A - character before the stream identifier creates a "negative" mapping.
It disables matching streams from already created mappings.

An optional view_specifier may be given after the stream specifier, which
specifies which view to use.

#### -vn (input/output)

As an input option, blocks all video streams of a file from being filtered or
being automatically selected or mapped for any output. See -discard
option to disable streams individually.

As an output option, disables video recording i.e. automatic selection or
mapping of any video stream. For full manual control see the -map
option.

#### -an (input/output)

As an input option, blocks all audio streams of a file from being filtered or
being automatically selected or mapped for any output. See -discard
option to disable streams individually.

As an output option, disables audio recording i.e. automatic selection or
mapping of any audio stream. For full manual control see the -map
option.

#### -qscale[:stream_specifier] q (output,per-stream)

Use fixed quality scale (VBR). The meaning of q/qscale is
codec-dependent.
If qscale is used without a stream_specifier then it applies only
to the video stream, this is to maintain compatibility with previous behavior
and as specifying the same codec specific value to 2 different codecs that is
audio and video generally is not what is intended when no stream_specifier is
used.

#### -r[:stream_specifier] fps (input/output,per-stream)

Set frame rate (Hz value, fraction or abbreviation).

As an input option, ignore any timestamps stored in the file and instead
generate timestamps assuming constant frame rate fps.
This is not the same as the -framerate option used for some input formats
like image2 or v4l2 (it used to be the same in older versions of FFmpeg).
If in doubt use -framerate instead of the input option -r.

As an output option:

video encoding

Duplicate or drop frames right before encoding them to achieve constant output
frame rate fps.

video streamcopy

Indicate to the muxer that fps is the stream frame rate. No data is
dropped or duplicated in this case. This may produce invalid files if fps
does not match the actual stream frame rate as determined by packet timestamps.
See also the setts bitstream filter.

#### -s[:stream_specifier] size (input/output,per-stream)

Set frame size.

As an input option, this is a shortcut for the video_size private
option, recognized by some demuxers for which the frame size is either not
stored in the file or is configurable – e.g. raw video or video grabbers.

As an output option, this inserts the scale video filter to the
end of the corresponding filtergraph. Please use the scale filter
directly to insert it at the beginning or some other place.

The format is 'wxh' (default - same as source).

#### -ar[:stream_specifier] freq (input/output,per-stream)

Set the audio sampling frequency. For output streams it is set by
default to the frequency of the corresponding input stream. For input
streams this option only makes sense for audio grabbing devices and raw
demuxers and is mapped to the corresponding demuxer options.

#### -ac[:stream_specifier] channels (input/output,per-stream)

Set the number of audio channels. For output streams it is set by
default to the number of input audio channels. For input streams
this option only makes sense for audio grabbing devices and raw demuxers
and is mapped to the corresponding demuxer options.

#### -acodec codec (input/output)

Set the audio codec. This is an alias for -codec:a.

#### -af filtergraph (output)

Create the filtergraph specified by filtergraph and use it to
filter the stream.

This is an alias for -filter:a, see the -filter option.

#### -filter[:stream_specifier] filtergraph (output,per-stream)

Create the filtergraph specified by filtergraph and use it to
filter the stream.

filtergraph is a description of the filtergraph to apply to
the stream, and must have a single input and a single output of the
same type of the stream. In the filtergraph, the input is associated
to the label in, and the output to the label out. See
the ffmpeg-filters manual for more information about the filtergraph
syntax.

See the -filter_complex option if you
want to create filtergraphs with multiple inputs and/or outputs.

#### -sq, -q, -qscale notes on time durations

duration and position are time duration specifications, defined in the
"Time duration" section of the ffmpeg-utils(1) manual. (See the Time duration
section in the ffmpeg-utils(1) manual.)

---

## ffprobe(1)

### 1 Synopsis

ffprobe [options] input_url

### 2 Description

ffprobe gathers information from multimedia streams and prints it in
human- and machine-readable fashion.

For example it can be used to check the format of the container used
by a multimedia stream and the format and type of each media stream
contained in it.

If a url is specified in input, ffprobe will try to open and
probe the url content. If the url cannot be opened or recognized as
a multimedia file, a positive exit code is returned.

If no output is specified as output with o ffprobe will write
to stdout.

ffprobe may be employed both as a standalone application or in
combination with a textual filter, which may perform more
sophisticated processing, e.g. statistical processing or plotting.

Options are used to list some of the formats supported by ffprobe or
for specifying which information to display, and for setting how
ffprobe will show it.

ffprobe output is designed to be easily parsable by a textual filter,
and consists of one or more sections of a form defined by the selected
writer, which is specified by the output_format option.

Sections may contain other nested sections, and are identified by a
name (which may be shared by other sections), and an unique
name. See the output of sections.

Metadata tags stored in the container or in the streams are recognized
and printed in the corresponding "FORMAT", "STREAM", "STREAM_GROUP_STREAM"
or "PROGRAM_STREAM" section.

### 3.4 Main options

#### -f format

Force format to use.

#### -unit

Show the unit of the displayed values.

#### -prefix

Use SI prefixes for the displayed values.
Unless the "-byte_binary_prefix" option is used all the prefixes
are decimal.

#### -byte_binary_prefix

Force the use of binary prefixes for byte values.

#### -sexagesimal

Use sexagesimal format HH:MM:SS.MICROSECONDS for time values.

#### -pretty

Prettify the format of the displayed values, it corresponds to the
options "-unit -prefix -byte_binary_prefix -sexagesimal".

#### -output_format, -of, -print_format writer_name[=writer_options]

Set the output printing format.

writer_name specifies the name of the writer, and
writer_options specifies the options to be passed to the writer.

For example for printing the output in JSON format, specify:

```
-output_format json

```

For more details on the available output printing formats, see the
Writers section below.

#### -sections

Print sections structure and section information, and exit. The output
is not meant to be parsed by a machine.

#### -select_streams stream_specifier

Select only the streams specified by stream_specifier. This
option affects only the options related to streams
(e.g. show_streams, show_packets, etc.).

For example to show only audio streams, you can use the command:

```
ffprobe -show_streams -select_streams a INPUT

```

To show only video packets belonging to the video stream with index 1:

```
ffprobe -show_packets -select_streams v:1 INPUT

```

#### -show_data

Show payload data, as a hexadecimal and ASCII dump (other formats can be
selected using -data_dump_format). Coupled with
-show_packets, it will dump the packets' data. Coupled with
-show_streams, it will dump the codec extradata.

The dump is printed as the "data" field. It may contain newlines.

#### -show_data_hash algorithm

Show a hash of payload data, for packets with -show_packets and for
codec extradata with -show_streams.

#### -show_error

Show information about the error found when trying to probe the input.

The error information is printed within a section with name "ERROR".

#### -show_format

Show information about the container format of the input multimedia
stream.

All the container format information is printed within a section with
name "FORMAT".

#### -show_entries section_entries

Set list of entries to show.

Entries are specified according to the following
syntax. section_entries contains a list of section entries
separated by :. Each section entry is composed by a section
name (or unique name), optionally followed by a list of entries local
to that section, separated by ,.

If section name is specified but is followed by no =, all
entries are printed to output, together with all the contained
sections. Otherwise only the entries specified in the local section
entries list are printed. In particular, if = is specified but
the list of local entries is empty, then no entries will be shown for
that section.

Note that the order of specification of the local section entries is
not honored in the output, and the usual display order will be
retained.

The formal syntax is given by:

```
LOCAL_SECTION_ENTRIES ::= SECTION_ENTRY_NAME[,LOCAL_SECTION_ENTRIES]
SECTION_ENTRY ::= SECTION_NAME[=[LOCAL_SECTION_ENTRIES]]
SECTION_ENTRIES ::= SECTION_ENTRY[:SECTION_ENTRIES]

```

For example, to show only the index and type of each stream, and the PTS
time, duration time, and stream index of the packets, you can specify
the argument:

```
packet=pts_time,duration_time,stream_index : stream=index,codec_type
```

To show all the entries in the section "format", but only the codec
type in the section "stream", specify the argument:

```
format : stream=codec_type
```

To show all the tags in the stream and format sections:

```
stream_tags : format_tags
```

To show only the title tag (if available) in the stream
sections:

```
stream_tags=title
```

#### -show_packets

Show information about each packet contained in the input multimedia
stream.

The information for each single packet is printed within a dedicated
section with name "PACKET".

#### -show_frames

Show information about each frame and subtitle contained in the input
multimedia stream.

The information for each single frame is printed within a dedicated
section with name "FRAME" or "SUBTITLE".

#### -show_log loglevel

Show logging information from the decoder about each frame according to
the value set in loglevel, (see -loglevel). This option requires -show_frames.

The information for each log message is printed within a dedicated
section with name "LOG".

#### -show_streams

Show information about each media stream contained in the input
multimedia stream.

Each media stream information is printed within a dedicated section
with name "STREAM".

#### -show_programs

Show information about programs and their streams contained in the input
multimedia stream.

Each media stream information is printed within a dedicated section
with name "PROGRAM_STREAM".

#### -show_stream_groups

Show information about stream groups and their streams contained in the
input multimedia stream.

Each media stream information is printed within a dedicated section
with name "STREAM_GROUP_STREAM".

#### -show_chapters

Show information about chapters stored in the format.

Each chapter is printed within a dedicated section with name "CHAPTER".