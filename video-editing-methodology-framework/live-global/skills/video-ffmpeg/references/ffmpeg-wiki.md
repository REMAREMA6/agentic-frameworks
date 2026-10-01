# FFmpeg Wiki — encoding, concatenation, seeking

Source: the FFmpeg Wiki (Trac), captured as-is from the live pages. Of the wiki's full
page list, the 3 pages below were captured — the ones relevant to the operations an
editing agent performs (encode, concat, seeking accuracy).
- https://trac.ffmpeg.org/wiki/Encode/H.264
- https://trac.ffmpeg.org/wiki/Concatenate
- https://trac.ffmpeg.org/wiki/Seeking
(Separate from the local man-pages.md, which documents the installed 6.1.1 build.)

---

## Encode/H.264 (x264 encoding guide)

This guide focuses on the encoder x264. It assumes you have ffmpeg compiled with --enable-libx264. If you need help compiling and installing see one of our compiling guides. See HWAccelIntro for information on supported hardware H.264 encoders.

There are two rate control modes that are usually suggested for general use: Constant Rate Factor (CRF) or Two-Pass ABR. Rate control decides how many bits will be used for each frame. This will determine the file size and also how quality is distributed. To know more about what the different rate control modes do see this post.

### Constant Rate Factor (CRF)

Use this rate control mode if you want to keep the best quality and care less about the file size. This is the recommended rate control mode for most uses.

This method allows the encoder to attempt to achieve a certain output quality for the whole file when output file size is of less importance. This provides maximum compression efficiency with a single pass. By adjusting the so-called quantizer for each frame, it gets the bitrate it needs to keep the requested quality level. The downside is that you can't tell it to get a specific filesize or not go over a specific size or bitrate, which means that this method is not recommended for encoding videos for streaming.

### 1. Choose a CRF value

The range of the CRF scale is 0–51, where 0 is lossless (for 8 bit only, for 10 bit use -qp 0), 23 is the default, and 51 is worst quality possible. A lower value generally leads to higher quality, and a subjectively sane range is 17–28. Consider 17 or 18 to be visually lossless or nearly so; it should look the same or nearly the same as the input but it isn't technically lossless.

The range is exponential, so increasing the CRF value +6 results in roughly half the bitrate / file size, while -6 leads to roughly twice the bitrate.

Choose the highest CRF value that still provides an acceptable quality. If the output looks good, then try a higher value. If it looks bad, choose a lower value.

Note: The 0–51 CRF quantizer scale mentioned on this page only applies to 8-bit x264. When compiled with 10-bit support, x264's quantizer scale is 0–63 (internally in x264 itself it is from -12 to 51 but ffmpeg libx264 wrapper shifted it, so that 0 is lossless, but only in supported profiles, High 10 does not support lossless). You can see what you are using by referring to the ffmpeg console output during encoding (yuv420p or similar for 8-bit, and yuv420p10le or similar for 10-bit). 8-bit is more common among distributors.

### 2. Choose a preset and tune

### Preset

A preset is a collection of options that will provide a certain encoding speed to compression ratio. A slower preset will provide better compression (compression is quality per filesize). This means that, for example, if you target a certain file size or constant bit rate, you will achieve better quality with a slower preset. Similarly, for constant quality encoding, you will simply save bitrate by choosing a slower preset.

Use the slowest preset that you have patience for. The available presets in descending order of speed are:

- ultrafast
- superfast
- veryfast
- faster
- fast
- medium – default preset
- slow
- slower
- veryslow
- placebo – ignore this as it is not useful (see FAQ)

You can see a list of current presets with -preset help (see example below). If you have the x264 binary installed, you can also see the exact settings these presets apply by running x264 --fullhelp.

### Tune

You can optionally use -tune to change settings based upon the specifics of your input. Current tunings include:

- film – use for high quality movie content; lowers deblocking
- animation – good for cartoons; uses higher deblocking and more reference frames
- grain – preserves the grain structure in old, grainy film material
- stillimage – good for slideshow-like content
- fastdecode – allows faster decoding by disabling certain filters
- zerolatency – good for fast encoding and low-latency streaming
- psnr – ignore this as it is only used for codec development
- ssim – ignore this as it is only used for codec development

For example, if your input is animation then use the animation tuning, or if you want to preserve grain in a film then use the grain tuning. If you are unsure of what to use or your input does not match any of tunings then omit the -tune option. You can see a list of current tunings with -tune help, and what settings they apply with x264 --fullhelp.

### Profile

The -profile:v option limits the output to a specific H.264 profile. You usually do not need to use this option and the recommendation is to omit setting the profile which will allow x264 to automatically select the appropriate profile.

Some devices (mostly very old or obsolete) only support the more limited Constrained Baseline or Main profiles. You can set these profiles with -profile:v baseline or -profile:v main. Most modern devices support the more advanced High profile.

Another reason to use this option is to match other video profiles if you want to concatenate them with the concat demuxer.

Note that usage of -profile:v is incompatible with lossless encoding and setting -profile:v high444 does not work.

List of profiles that x264 supports.

- baseline
- main
- high
- high10 (first 10 bit compatible profile)
- high422 (supports yuv420p, yuv422p, yuv420p10le and yuv422p10le). With -g 1 -pix_fmt yuv422p10le, High 4:2:2 Intra Profile.
- high444 (supports as above as well as yuv444p and yuv444p10le). With -g 1 -pix_fmt yuv444p10le, High 4:4:4 Intra Profile.

### List presets and tunes

To list all possible internal presets and tunes:

```
ffmpeg -hide_banner -f lavfi -i nullsrc -c:v libx264 -preset help -f mp4 -
```

Note: Windows users may need to use NUL instead of - as the output.

### CRF Example

This command encodes a video with good quality, using slower preset to achieve better compression:

```
ffmpeg -i input -c:v libx264 -preset slow -crf 22 -c:a copy output.mkv
```

Note that in this example the audio stream of the input file is simply stream copied over to the output and not re-encoded.

If you are encoding a set of videos that are similar, apply the same settings to all the videos: this will ensure that they will all have similar quality.

### Two-Pass

Use this rate control mode if you are targeting a specific output file size, and if output quality from frame to frame is of less importance. This is best explained with an example. Your video is 10 minutes (600 seconds) long and an output of 200 MiB is desired. Since bitrate = file size / duration:

```
(200 MiB * 8388.608 [converts MiB to kBit; note: not 8192 as 1 kBit is always 1000 bit]) / 600 seconds = ~2796 kBit/s total bitrate
2796 - 128 kBit/s (desired audio bitrate) = 2668 kBit/s video bitrate
```

You can also forgo the bitrate calculation if you already know what final (average) bitrate you need.

### Two-Pass Example

For two-pass, you need to run ffmpeg twice, with almost the same settings, except for:

- In pass 1 and 2, use the -pass 1 and -pass 2 options, respectively.
- In pass 1, output to a null file descriptor, not an actual file. (This will generate a logfile that ffmpeg needs for the second pass.)
- In pass 1, you may leave audio out by specifying -an.

Warning: When using option -an, you may eventually get a segfault or a broken file. If so, remove option -an and replace by -vsync cfr to the first pass.

For example:

```
ffmpeg -y -i input -c:v libx264 -b:v 2600k -pass 1 -an -f null /dev/null && \
ffmpeg -i input -c:v libx264 -b:v 2600k -pass 2 -c:a aac -b:a 128k output.mp4
```

Note: Windows users should use NUL instead of /dev/null and ^ (in command prompt) or ` (in PowerShell) instead of \.

As with CRF, choose the slowest -preset you can tolerate, and optionally apply a -tune setting and -profile:v.

### Lossless H.264

If the profile is High 4:4:4 Predictive you can use -crf 0 to create a lossless video, otherwise use -qp 0 (High 10 profile does not support lossless). Two useful presets for this are ultrafast or veryslow since either a fast encoding speed or best compression are usually the most important factors.

Fast encoding example:

```
ffmpeg -i input -c:v libx264 -preset ultrafast -qp 0 output.mkv
```

Best compression example:

```
ffmpeg -i input -c:v libx264 -preset veryslow -qp 0 output.mkv
```

Note that lossless output files will likely be huge, and most non-FFmpeg based players will not be able to decode lossless. Therefore, if compatibility or file size are an issue, you should not use lossless.

Tip: If you're looking for an output that is roughly "visually lossless" but not technically lossless, use a -crf value of around 17 or 18 (you'll have to experiment to see which value is acceptable for you). It will likely be indistinguishable from the source and not result in a huge, possibly incompatible file like true lossless mode.

### Overwriting default preset settings

While -preset chooses the best possible settings for you, you can overwrite these with the x264-params option, or by using the libx264 private options (see ffmpeg -h encoder=libx264). This is not recommended unless you know what you are doing. The presets were created by the x264 developers and tweaking values to get a better output is usually a waste of time.

Example:

```
ffmpeg -i input -c:v libx264 -preset slow -crf 22 -x264-params keyint=123:min-keyint=20 -c:a copy output.mkv
```

Warning: Do not use the option x264opts, as it will eventually be removed. Use x264-params instead.

### Additional Information & Tips

### CBR (Constant Bit Rate)

There is no native or true CBR mode, but you can "simulate" a constant bit rate setting by tuning the parameters of a one-pass average bitrate encode:

```
ffmpeg -i input.mp4 -c:v libx264 -x264-params "nal-hrd=cbr" -b:v 1M -minrate 1M -maxrate 1M -bufsize 2M output.ts
```

In the above example, -bufsize is the "rate control buffer", so it will enforce your requested "average" (1 MBit/s in this case) across each 2 MBit worth of video. Here it is assumed that the receiver / player will buffer that much data, meaning that a fluctuation within that range is acceptable.

CBR encodes are usually inefficient if the video is easy to encode (e.g., empty or black frames).

### Constrained encoding (VBV / maximum bit rate)

Use this mode if you want to constrain the maximum bitrate used, or keep the stream's bitrate within certain bounds. This is particularly useful for online streaming, where the client expects a certain average bitrate, but you still want the encoder to adjust the bitrate per-frame.

You can use -crf or -b:v with a maximum bit rate by specifying both -maxrate and -bufsize:

```
ffmpeg -i input -c:v libx264 -crf 23 -maxrate 1M -bufsize 2M output.mp4
```

This will effectively "target" -crf 23, but if the output were to exceed 1 MBit/s, the encoder would increase the CRF to prevent bitrate spikes. However, be aware that libx264 does not strictly control the maximum bit rate as you specified (the maximum bit rate may be well over 1M for the above file). To reach a perfect maximum bit rate, use two-pass.

In another example, instead of using constant quality (CRF) as a target, the average bitrate is set. A two-pass approach is preferred here:

```
ffmpeg -i input -c:v libx264 -b:v 1M -maxrate 1M -bufsize 2M -pass 1 -f mp4 /dev/null
ffmpeg -i input -c:v libx264 -b:v 1M -maxrate 1M -bufsize 2M -pass 2 output.mp4
```

### Low Latency

x264 offers a -tune zerolatency option for low latency streaming.

### Blu-ray

See Authoring a professional Blu-ray Disc with x264.

### Pre-testing your settings

Encode a random section instead of the whole video with the -ss and -t/-to options to quickly get a general idea of what the output will look like.

- -ss: Offset time from beginning. Value can be in seconds or HH:MM:SS format.
- -t: Duration. Value can be in seconds or HH:MM:SS format.
- -to: Stop writing the output at specified position. Value can be in seconds or HH:MM:SS format.

### faststart for web video

You can add -movflags +faststart as an output option if your videos are going to be viewed in a browser. This will move some information to the beginning of your file and allow the video to begin playing before it is completely downloaded by the viewer. It is not required if you are going to use a video service such as YouTube. YouTube recommends using faststart, so they can begin re-encoding before uploads complete.

See also How to check if Fast Start is enabled for playback.

### Custom preset file

Refer to the -vpre output option in the documentation.

### OpenCL

To enable OpenCL lookahead add -x264opts opencl or -x264-params opencl=true to your command line. It will give a slight encoding speed boost using GPU, without hurting quality.

You will see Compiling OpenCL kernels... or OpenCL acceleration enabled with NVIDIA ..., also file x264_lookahead.clbin will be created, which can deleted safely after encoding.

Don't forget about HWAccel too, e.g.: -hwaccel auto -i input

### NvEnc

If you have access to the Nvidia NvEnc hardware (ffmpeg -encoders shows h264_nvenc) then you can use ffmpeg -h encoder=h264_nvenc to see the specific options it provides.

See https://trac.ffmpeg.org/wiki/HWAccelIntro#NVENC for troubleshooting tips

Examples:

Maximum speed
```
ffmpeg -i INPUT_NAME -c:v h264_nvenc -preset p1 OUTPUT-NAME
```

Highest quality
```
ffmpeg -i INPUT_NAME -c:v h264_nvenc -qp 15 -profile:v high444p -pix_fmt yuv444p -tune hq -preset p7 -rc constqp -rc-lookahead 32 OUTPUT_NAME
```
(qp 15 is visually lossless)

### FAQ

### Will two-pass provide a better quality than CRF?

No, though it does allow you to target a file size more accurately.

### Why is placebo a waste of time?

It helps at most ~1% in terms of quality, compared to the veryslow preset at the cost of a much higher encoding time. It's diminishing returns: veryslow helps about 3% compared to the slower preset, slower helps about 5% compared to the slow preset, and slow helps about 5-10% compared to the medium preset.

### How do the different presets influence encoding time?

This depends on the source material, the target bitrate, and your hardware configuration. In general, the higher the bitrate, the more time needed for encoding.

Here is an example that shows the (normalized) encoding time for a two-pass encode of a 1080p video:

Going from medium to slow, the time needed increases by about 40%. Going to slower instead would result in about 100% more time needed (i.e. it will take twice as long). Compared to medium, veryslow requires 280% of the original encoding time, with only minimal improvements over slower in terms of quality.

Using fast saves about 10% encoding time, faster 25%. ultrafast will save 55% at the expense of much lower quality.

### Why doesn't my lossless output look lossless?

If your input files are RGB, it's the RGB to YUV color space conversion. Use -c:v libx264rgb instead.

See HWAccelIntro for information on supported hardware H.264 encoders and decoders.

### Encoding for dumb players

You may need to use -vf format=yuv420p (or the alias -pix_fmt yuv420p) for your output to work in QuickTime and most other players. These players only support the YUV planar color space with 4:2:0 chroma subsampling for H.264 video. Otherwise, depending on your source, ffmpeg may output to a pixel format that may be incompatible with these players.

---

## Concatenate (concatenating media files)

If you have media files with exactly the same codec and codec parameters you can concatenate them as described in "Concatenation of files with same codecs". If you have media with different codecs you can concatenate them as described in "Concatenation of files with different codecs" below.

### Concatenation of files with same codecs

There are two methods within ffmpeg that can be used to concatenate files of the same type:

- the concat demuxer
- the concat protocol

The demuxer is more flexible – it requires the same codecs, but different container formats can be used; and it can be used with any container formats, while the protocol only works with a select few containers.

### Concat demuxer

You can read about the concat demuxer in the documentation. This demuxer reads a list of files and other directives from a text file and demuxes them one after the other, as if all their packets had been muxed together. All files must have the same streams (same codecs, same time base, etc.) but can be wrapped in different container formats.

### Instructions

Create a file mylist.txt with all the files you want to have concatenated in the following form (lines starting with a # are ignored):

```
# this is a comment
file '/path/to/file1.wav'
file '/path/to/file2.wav'
file '/path/to/file3.wav'
```

Note that these can be either relative or absolute paths. Then you can stream copy or re-encode your files:

```
ffmpeg -f concat -safe 0 -i mylist.txt -c copy output.wav
```

The -safe 0 above is not required if the paths are relative.

### Automatically generating the input file

It is possible to generate this list file with a bash for loop, or using printf. Either of the following would generate a list file containing every *.wav in the working directory:

```
# with a bash for loop
for f in *.wav; do echo "file '$f'" >> mylist.txt; done
# or with printf
printf "file '%s'\n" *.wav > mylist.txt
```

On Windows Command-line:

```
(for %i in (*.wav) do @echo file '%i') > mylist.txt
```

Or for Windows Powershell:

```
foreach ($i in Get-ChildItem .\*.wav) {"file '$i'" | Out-File mylist.txt -Encoding utf8 -Append}
```

Or for Windows bat-file:

```
(for %%i in (*.wav) do @echo file '%%i') > mylist.txt
```

If your shell supports process substitution (like Bash and Zsh), you can avoid explicitly creating a list file and do the whole thing in a single line. This would be impossible with the concat protocol (see below). Make sure to generate absolute paths here, since ffmpeg will resolve paths relative to the list file your shell may create in a directory such as "/proc/self/fd/". Further, this process will fail if file names contain a single quote (e.g. 's) and an actual file must be generated. (From docs: https://ffmpeg.org/ffmpeg-formats.html#concat-1 3.5.1 Syntax: special characters and spaces must be escaped with backslash or single quotes)

From docs: https://ffmpeg.org/ffmpeg-formats.html#concat-1
3.5.1 Syntax
The script is a text file in extended-ASCII, with one directive per line. Empty lines, leading spaces and lines starting with # are ignored. The following directive is recognized:
file path
Path to a file to read; special characters and spaces must be escaped with backslash or single quotes.
All subsequent file-related directives apply to that file.

```
ffmpeg -f concat -safe 0 -i <(for f in ./*.wav; do echo "file '$PWD/$f'"; done) -c copy output.wav
ffmpeg -f concat -safe 0 -i <(printf "file '$PWD/%s'\n" ./*.wav) -c copy output.wav
ffmpeg -f concat -safe 0 -i <(find . -name '*.wav' -printf "file '$PWD/%p'\n") -c copy output.wav
```

You can also loop a video. This example will loop input.mkv 10 times:

```
for i in {1..10}; do printf "file '%s'\n" input.mkv >> mylist.txt; done
ffmpeg -f concat -i mylist.txt -c copy output.mkv
```

### Changing playlist files on the fly

The concat demuxer opens the referenced files only when they are needed. This allows us to swap the referenced files atomically behind the demuxers back to be able to use the concat demuxer as a changeable live source. Check out the following example file list.txt:

```
ffconcat version 1.0
file dummy.mxf
file dummy.mxf
```

dummy.mxf is referenced twice to make sure the concat demuxer reopens the file when it reaches it. Combine this with infinite looping and you are done:

```
ffmpeg -re -stream_loop -1 -f concat -i list.txt -flush_packets 0 -f mpegts udp://127.0.0.1:5000?pkt_size=1316
```

Now you can change the looping clip by a simple move command:

```
mv next_clip.mxf dummy.mxf
```

### Automatically appending to the list file

Concatenation does not work if the next clip for does not exist at the moment, because decoding won't start until the whole list is read. However, it is possible to refer to another list at the end of the current list. The following script provides an example for this mechanism:

```
#!/bin/bash

fn_concat_init() {
 echo "fn_concat_init"
 concat_pls=`mktemp -u -p . concat.XXXXXXXXXX.txt`
 concat_pls="${concat_pls#./}"
 echo "concat_pls=${concat_pls:?}"
 mkfifo "${concat_pls:?}"
 echo
}

fn_concat_feed() {
 echo "fn_concat_feed ${1:?}"
 {
 >&2 echo "removing ${concat_pls:?}"
 rm "${concat_pls:?}"
 concat_pls=
 >&2 fn_concat_init
 echo 'ffconcat version 1.0'
 echo "file '${1:?}'"
 echo "file '${concat_pls:?}'"
 } >"${concat_pls:?}"
 echo
}

fn_concat_end() {
 echo "fn_concat_end"
 {
 >&2 echo "removing ${concat_pls:?}"
 rm "${concat_pls:?}"
 # not writing header.
 } >"${concat_pls:?}"
 echo
}

fn_concat_init

echo "launching ffmpeg ... all.mkv"
timeout 60s ffmpeg -y -re -loglevel warning -i "${concat_pls:?}" -pix_fmt yuv422p all.mkv &

ffplaypid=$!

echo "generating some test data..."
i=0; for c in red yellow green blue; do
 ffmpeg -loglevel warning -y -f lavfi -i testsrc=s=720x576:r=12:d=4 -pix_fmt yuv422p -vf "drawbox=w=50:h=w:t=w:c=${c:?}" test$i.mkv
 fn_concat_feed test$i.mkv
 ((i++));
 echo
done
echo "done"

fn_concat_end

wait "${ffplaypid:?}"

echo "done encoding all.mkv"
```

Note that recursively referencing playlist files will cause ffmpeg to eventually run out of file descriptors (or other resources) because ffmpeg only closes the playlist file when the playlist has finished, but in the example above because of the recursive chaining none of the playlist files actually end.

### Concat protocol

While the demuxer works at the stream level, the concat protocol works at the file level. Certain files (MPEG-2 transport streams, possibly others) can be concatenated. This can be used analogously to cat on UNIX-like systems or copy on Windows.

### Instructions

The following command concatenates three MPEG-2 TS files without any media processing, and is analogous to using the cat command:

```
ffmpeg -f data -i "concat:input1.ts|input2.ts|input3.ts" -map 0 -c copy -f data output.ts
```

The following command presents three MPEG-2 TS files as a single conjoined input, and streamcopies the media streams to a new output file:

```
ffmpeg -i "concat:input1.ts|input2.ts|input3.ts" -c copy output.ts
```

### Using intermediate files

If you have MP4 files, these could be losslessly concatenated by first transcoding them to MPEG-2 transport streams. With H.264 video and AAC audio, the following can be used:

```
ffmpeg -i input1.mp4 -c copy intermediate1.ts
ffmpeg -i input2.mp4 -c copy intermediate2.ts
ffmpeg -i "concat:intermediate1.ts|intermediate2.ts" -c copy output.mp4
```

### Using named pipes to avoid intermediate files

If you're using a system that supports named pipes, you can use those to avoid creating intermediate files. This sends stderr (to which ffmpeg sends all the written data) to /dev/null, to avoid cluttering up the command-line:

```
mkfifo temp1 temp2
ffmpeg -y -i input1.mp4 -c copy -bsf:v h264_mp4toannexb -f mpegts temp1 2> /dev/null & \
ffmpeg -y -i input2.mp4 -c copy -bsf:v h264_mp4toannexb -f mpegts temp2 2> /dev/null & \
ffmpeg -f mpegts -i "concat:temp1|temp2" -c copy -bsf:a aac_adtstoasc output.mp4
```

The additional -y switch is needed to force ffmpeg to write to existing files temp1 and temp2, which are the named pipes. Without the switch, the first two ffmpeg programs running in the background will not produce any output because they wait for interactive yes/no answers to the questions whether to overwrite existing files.

All MPEG codecs (MPEG-4 Part 10 / AVC, MPEG-4 Part 2, MPEG-2 Video, MPEG-1 Audio Layer II, MPEG-2 Audio Layer III (MP3), MPEG-4 Part III (AAC)) are supported in the MPEG-TS container format, although the commands above would require some alteration (e.g., the -bsf bitstream filters will have to be changed).

### Concatenation of files with different codecs

In many cases, input files will have different codecs or different codec properties, which makes it impossible to use any of the above methods.

### Concat filter

See the concat filter documentation for more info. The filter works on segments of synchronized video and audio streams. All segments must have the same number of streams of each type, and that will also be the number of streams at output.

Note: Filters are incompatible with stream copying; you can't use -c copy with this method. Since you have to re-encode the video and audio stream(s), and since re-encoding may introduce compression artifacts, make sure to add proper target bitrate or quality settings. See the encoding guides for more info.

For the concat filter to work, the inputs have to be of the same frame dimensions (e.g., 1920x1080 pixels) and should have the same framerate. Therefore, you may at least have to add a scale or scale2ref filter before concatenating videos. A handful of other attributes have to match as well, like the stream aspect ratio. Refer to the documentation of the filter for more info.

### Instructions

Let's say we have three files that we want to concatenate – each of them with one video and audio stream. The concat filter command would look like this:

```
ffmpeg -i input1.mp4 -i input2.webm -i input3.mov \
-filter_complex "[0:v:0][0:a:0][1:v:0][1:a:0][2:v:0][2:a:0]concat=n=3:v=1:a=1[outv][outa]" \
-map "[outv]" -map "[outa]" output.mkv
```

Now, let's dissect that command. We first specify all the input files, then instantiate a -filter_complex filtergraph – this is needed instead of -filter:v because it has multiple inputs and outputs.

The following line:

```
[0:v:0][0:a:0][1:v:0][1:a:0][2:v:0][2:a:0]
```

tells ffmpeg which streams to take from the input files and send as input to the concat filter. In this case, video stream 0 [0:v:0] and audio stream 0 [0:a:0] from input 0 (input1.mp4 in this example), and video stream 0 [1:v:0] and audio stream 0 [1:a:0] from input 1 (input2.webm), etc.

```
concat=n=3:v=1:a=1[outv][outa]'
```

This is the concat filter itself. n=3 is telling the filter that there are three input segments; v=1 is telling it that there will be one video stream per segment; a=1 is telling it that there will be one audio stream per segment. The filter then concatenates these segments and produces two output streams. [outv] and [outa] are names for these output streams. Note that the quotes around the filter section are required.

The following image shows the stream mapping to and from the filter in the above example:

You can then either re-use these streams in other filters, or map them to the output file:

```
-map "[outv]" -map "[outa]" output.mkv
```

This tells ffmpeg to use the results of the concat filter rather than the streams directly from the input files.

### Using an external script

There is a Bash script called mmcat which was useful for older versions of ffmpeg that did not include the concat filter.

---

## Seeking

To extract specific part of input: seeking has to be performed on which first.

-ss can be used to seek within the input several ways.

### Input seeking

Specify -ss before -i:

```
ffmpeg -ss 00:23:00 -i "Mononoke.Hime.mkv" -frames:v 1 "out1.jpg"
```

The demo produces 1 image frame at 23 min from the beginning of the movie.

The input will be parsed by keyframe, which is very fast.

As of FFmpeg 2.1, when transcoding with ffmpeg (i.e. not stream copying): -ss is also "frame-accurate" even as input option.

Previous behavior (seek only to nearest preceding keyframe, despite inaccuracy) can be restored with -noaccurate_seek.

There's no general rule on setting times for inaccurate seeking appropriately:
For that depends on the keyframe interval used when encoding.

As reference, libx264 by default uses GOP (Group of Pictures) size of 250:
Which means 1 keyframe every 10 s if 25 FPS.

### Output seeking

Specify -ss after -i:

```
ffmpeg -i "Mononoke.Hime.mkv" -ss 23:00 -frames:v 1 "out2.jpg"
```

The demo also produces 1 image frame precisely at 23 min from the beginning of the movie.

Here, the input is decoded (and discarded) until it reaches the position indicated by -ss.

This will be done relatively slow, frame-by-frame.

The main advantage is that when applying filters to output stream: the timestamps aren't reset prior to filtering.

E.g. when burning subtitles onto video, the subtitle timestamps don't have to be modified.

But the drawback is that may take long for excessive decoding: bigger the offset, longer the time.

### Combined seeking

Specify -ss both before/after -i:

```
ffmpeg -ss 22:30 -i "Mononoke.Hime.mkv" -ss 30 -frames:v 1 "out3.jpg"
```

As of FFmpeg 2.1, combined seeking is still possible.

But I (c-14) have yet to find which a valid use case: for -ss as input option shall be both fast and accurate.

The demo seeks via keyframe to ~ 22:30, then accurately to 23:00 (22:30 + 30).

Semantically valid, but mostly useless.

### Notes

### Cutting small sections

To extract a small segment amid a movie, it can be used in combination with -t:

Which specifies the duration, like -ss 60 -t 10 to capture from 60 s to 70 s.

Or use -to to specify an out point: like -ss 60 -to 70 to capture the same.

-t, -to are mutually exclusive: when both specified, -t takes precedence.

Note when -ss used before -i only: (-ss as input option) the timestamps will be reset according to 0.

So -t and -to shall be the same.

To keep original timestamps unmodified: add -copyts.

E.g.

(outdated, see # Input seeking)

```
ffmpeg -ss 1:00 -i "video.mp4" -to 2:00 -c copy "cut.mp4"
ffmpeg -ss 1:00 -i "video.mp4" -to 2:00 -c copy -copyts "cut.mp4"
ffmpeg -i "video.mp4" -ss 1:00 -to 2:00 -c copy "cut.mp4"
```

#1 cut from 1:00 to 3:00 (of original), using faster (inaccurate) seek.
#2 cut from 1:00 to 2:00 intended, using faster (inaccurate) seek.
#3 cut from 1:00 to 2:00 intended, using slower (accurate) seek.
[ #1, #2 are essentially Combined seeking: now mostly meaningless. ]

Enable -avoid_negative_ts when -c copy alike (stream copy): if intended to reuse with concat demuxer.

E.g.

```
ffmpeg -ss 3:00 -i "video.mp4" -t 60 -c copy -avoid_negative_ts 2 "cut.mp4"
```

[ -avoid_negative_ts
int, output
Shift timestamps so they start at 0.
Default: -1
|-1| "auto": Enable when required by target format.
|0| "disabled": Shift no timestamp. [ Doesn't mean "-copyts". ]
|1| "make_non_negative": [ Shift to make timestamps non-negative. (based on the 1st timestamp) Affects not following non-monotonic timestamps. ]
|2| "make_zero": Shift to make timestamps start at 0. When enabled, all output timestamps are shifted by equal amount. Stream desync and relative timestamp differences are preserved as before shifting.
"-copyts" takes precedence of "-avoid_negative_ts" when both specified. ]

[ Unclear Unverified: https://trac.ffmpeg.org/wiki/Seeking?action=diff&version=24
If have to re-encode anyway, e.g. to apply filters like "afade" that can be very slow.
Make sure to use `-ss 120 -i "some.mov" -to 60` alike to get the 1 min: from 120 s to (( 120 + 60 )) s.
Not "-to 180" for the 3 min starting at 120 s. ]

### Time unit syntax

2 formats supported:

|*| Sexagesimal ("Hour:MM:SS.Millisecond", as in "01:23:45.678")
|*| Seconds

If the fraction part presents (e.g. "02:30.05"): it's interpreted as "2 m 30.05 s", not the 6th frame of 02:30. (per SMPTE timecode)

Equivalent as "150.05" in seconds.

Example of SMPTE timecode:
https://trac.ffmpeg.org/attachment/ticket/11055/Ticket_11055.m2ts.xml

### Seeking while codec copy

Using -ss with -c copy alike may not be accurate: since ffmpeg may only split on I-frame (keyframe independently decodable) alike.

Though it may, if applicable: auto-adjust the stream's start time to negative to compensate.

E.g. (with typical video) requested timestamp 157 s; but no keyframe until 159 s:
It shall include ~ 2 s audio (no video) at the start, and start from the 1st keyframe.

[ ^ https://trac.ffmpeg.org/ticket/11018#comment:2 ]

So be careful when splitting and doing codec copy.