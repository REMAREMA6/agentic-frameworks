# API reference — Remotion

Source: https://www.remotion.dev/docs/api (API overview) and the individual API pages
listed per entry, captured as-is from the live pages. Installed version in the consumer
project: Remotion `4.0.495`.

Key API pages captured:
- https://www.remotion.dev/docs/use-current-frame
- https://www.remotion.dev/docs/use-video-config
- https://www.remotion.dev/docs/interpolate
- https://www.remotion.dev/docs/sequence
- https://www.remotion.dev/docs/offthreadvideo
- https://www.remotion.dev/docs/staticfile
- https://www.remotion.dev/docs/get-compositions
- https://www.remotion.dev/docs/ssr (renderer API list)

---

## API overview (remotion package)

### remotion — core APIs

- `useCurrentFrame()` — Obtain the current time
- `useVideoConfig()` — Get the duration, dimensions and FPS of a composition
- `interpolate()` — Map a range of values to another
- `interpolateColors()` — Map a range of values to colors
- `Easing` — Customize animation curve of interpolate()
- `spring()` — Physics-based animation primitive
- `measureSpring()` — Determine the duration of a spring
- `<AbsoluteFill>` — Position content absolutely and in full size
- `<Composition>` — Define a video
- `<Still>` — Define a still
- `<Sequence>` — Time-shifts its children
- `<Series>` — Display contents after another
- `<Loop>` — Play some content repeatedly
- `<Freeze>` — Freeze some content in time
- `<Folder>` — Organize compositions in the Studio sidebar
- `<OffthreadVideo>` — Alternative to `<Html5Video>`; renders a video as an image
- `<Html5Video>` — Synchronize a `<video>` with Remotion's time
- `<Html5Audio>` — Synchronize an `<audio>` with Remotion's time
- `<AnimatedImage>` — Display a GIF, AVIF or animated WebP image
- `<Img>` — Render an `<img>` tag and wait for it to load
- `<IFrame>` — Render an `<iframe>` tag and wait for it to load
- `<CanvasImage>` — Render an image into a canvas and apply effects
- `createEffect()` — Create custom effects for canvas components
- `<HtmlInCanvas>` — Draw DOM content into a canvas via HTML-in-canvas
- `getInputProps()` — Receive the user-defined input data
- `getRemotionEnvironment()` — Determine if you are currently previewing or rendering
- `registerRoot()` — Initialize a Remotion project
- `delayRender()` — Block a render from continuing
- `continueRender()` — Unblock a render
- `cancelRender()` — Abort on error
- `staticFile()` — Access file from public/ folder
- `VERSION` — Get the current version of Remotion
- `InteractivitySchema` — Define timeline controls for components and effects
- `Interactive.withSchema()` — Expose component props as Studio timeline controls

### @remotion/bundler

- `bundle()` — Create a Webpack bundle (or Rspack if enabled) from Node.js, preparing a
  project for `renderMedia()`.

### @remotion/captions

- `Caption` — An object shape for captions
- `parseSrt()` — Parse a `.srt` file into a Caption array
- `serializeSrt()` — Serialize a `.srt` file into a Caption array
- `createTikTokStyleCaptions()` — Structure the captions for TikTok-style display

### @remotion/gif

- `<Gif>` — Render a GIF
- `getGifDurationInSeconds()` — Get the runtime of a GIF
- `preloadGif()` — Prepare a GIF for displaying in the Player

### @remotion/renderer (SSR APIs)

- `getCompositions()` — List available compositions
- `selectComposition()` — Get a composition
- `renderMedia()` — Render a video or audio
- `renderFrames()` — Render a series of images
- `renderStill()` — Render a single image
- `stitchFramesToVideo()` — Turn images into a video
- `openBrowser()` / `ensureBrowser()` — Open a Chrome browser to reuse across renders
- `makeCancelSignal()` — Create token to later cancel a render
- `getVideoMetadata()` — Get metadata from a video file in Node.js
- `getSilentParts()` — Obtain silent portions of a video or audio
- `combineChunks()` — Combine chunks of partial renders
- `ensureFfmpeg()` / `ensureFfprobe()` — Check for binaries and install if not existing
- `getCanExtractFramesFast()` — Probes for fast extraction for `<OffthreadVideo>`

---

## useCurrentFrame()

With this hook, you can retrieve the current frame of the video. Frames are 0-indexed,
meaning the first frame is 0, the last frame is the duration of the composition in
frames minus one.

If the component you are writing is inside a component with a `from` prop (such as an
`<AbsoluteFill>` with `from={10}`), `useCurrentFrame()` will return the frame relative to
when the parent starts. Example: timeline marker positioned at frame 25 — a Title
component returns 25, but a Subtitle component inside an `<AbsoluteFill from={10}>`
returns 15.

Using timing props, you can compose multiple elements together and time-shift them
independently without changing their animation.

### Getting the absolute frame of the timeline

In rare circumstances, you want access to the absolute frame of the timeline inside a
timed component. Call `useCurrentFrame()` in the top-level component and pass it down as
a prop.

Compatibility: Chrome, Firefox, Safari; client-side rendering, server-side rendering,
Player, Studio.

## useVideoConfig()

A hook to get information about the video that's being rendered.

### Return value

An object with the following properties:

- `width` — The width of the composition in pixels, or the width of a `<Sequence>` if
  the component that calls useVideoConfig() is a child of a `<Sequence>` that defines a
  width.
- `height` — Same, for height.
- `fps` — The frame rate of the composition, in frames per second.
- `durationInFrames` — If inside a `<Sequence>`, the duration of the sequence in frames.
  If not, the duration of the composition in frames.
- `id` — The ID of the composition. Same as the `id` prop of `<Composition>`.
- `defaultProps` — The object you defined as `defaultProps` in your composition.
- `props` (v4.0.0) — The props that were passed to the composition, after all
  transformations.
- `defaultCodec` (v4.0.54) — The default codec used for rendering this composition. Use
  `calculateMetadata()` to modify it.
- `defaultSampleRate` (v4.0.448) — The default audio sample rate used for rendering this
  composition. Use `calculateMetadata()` to modify it.

These properties are controlled by passing them as props to `<Composition>`.

## interpolate()

Allows you to map a range of values to another using a concise syntax.

### Example: Fade-in effect

Calculating the opacity for a certain point of time — at frame 0 we want opacity 0, at
frame 20 we want opacity 1:

```
const frame = useCurrentFrame(); // 10
const opacity = interpolate(frame, [0, 20], [0, 1]); // 0.5
```

### Example: Fade in and out

Multiple points in one call, using `useVideoConfig()` for the duration:

```
const frame = useCurrentFrame();
const {durationInFrames} = useVideoConfig();
const opacity = interpolate(
  frame,
  [0, 20, durationInFrames - 20, durationInFrames],
  [0, 1, 1, 0],
);
```

### API

Takes four arguments:

- The input value.
- The range of values that you expect the input to assume (inputRange).
- The range of output values that you want the input to map to (outputRange).
- Options object:

`inputRange` and `outputRange` must have the same length and at least one value. With one
value, `interpolate()` always returns the only output value (single-value ranges are
supported from v4.0.469).

- `extrapolateLeft?` (default `extend`) — What should happen if the input value is outside
  the left side of the input range: `extend` (interpolate nonetheless), `clamp` (return
  the closest value inside the range), `wrap` (loops the value change), `identity`
  (return the input value).
- `extrapolateRight?` (default `extend`) — Same as extrapolateLeft, except for values
  outside the right of the input range.
- `easing?` (default `(x) => x`) — Pass a single function to customize the normalized
  progress within the active segment (between two adjacent keyframes).
- Per-segment easing (array, v4.0.462) — Pass an array of easing functions with one entry
  per segment between consecutive keyframes. Length must be `inputRange.length - 1`.
  For a single keyframe, pass an empty array.
- `output?` (v4.0.490, default `linear`) — Controls how the eased progress maps to the
  outputRange. `output: 'perceptual-scale'` gives scale interpolation where visible area
  changes linearly (`Math.sign(v) * v**2` then back via signed sqrt).
- `posterize` (v4.0.470) — Quantizes the input value before interpolation, to sample an
  animation every n frames instead of updating on every frame. Must be a positive finite
  number.

## <Sequence>

A component that wraps its children and gives them a different timeline. By default, the
wrapper starts at the beginning, but a `from` prop can shift it.

### Props

- `from?` — The frame at which the sequence starts.
- `durationInFrames?` — Duration in frames of the sequence.
- `trimBefore?` (v4.0.482) — Cuts off the beginning of the sequence.
- `freeze?` (v4.0.476) — Specify a number of frames to freeze the sequence at the
  beginning.
- `height?` (v4.0.80), `width?` (v4.0.80) — The dimensions of the sequence; affects what
  `useVideoConfig()` returns for children.
- `name?` — Name of the sequence shown in the timeline.
- `layout?` — Whether the sequence is laid out as a flex container.
- `cropLeft?`/`cropRight?`/`cropTop?`/`cropBottom?` (v4.0.500) — Crop the sequence.
- `style?` (v3.0.27), `className?` (v3.3.45).
- `showInTimeline?` (v4.0.110), `hidden?` (v4.0.462).

### Delay / Trim end / Trim start

- Delaying a sequence: give it a `from` prop.
- Trimming the end: `durationInFrames`. The sequence will be shorter than the clip; the
  clip is still mounted while the sequence is active (see `loop`/rendering behavior).
- Trimming the start AND delaying: combine `from` and `trimBefore`.

Play sequences sequentially with `<Series>`.

## <OffthreadVideo>

Part of the `remotion` package; an alternative to `<Html5Video>` that renders video as an
image. It is recommended for server-side rendering and generally performs well.

```
import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';

export const MyVideo = () => {
  return (
    <AbsoluteFill>
      <OffthreadVideo src={staticFile('video.webm')} />
    </AbsoluteFill>
  );
};
```

You can load a video from an URL as well:

```
<OffthreadVideo src="https://remotion.media/BigBuckBunny.mp4" />
```

Props include everything `<Img>` accepts. For the supported codec list, see the
<OffthreadVideo> compatibility section in the docs. Performance tips: cache size and
thread count can be controlled from the renderer (`offthreadVideoCacheSizeInBytes`,
`offthreadVideoThreads`).

## staticFile()

Turns a file in your `public/` folder into a URL which you can then load into your
project.

```
import {Img, staticFile} from 'remotion';

const myImage = staticFile(`/my-image.png`);
<Img src={myImage} />;
```

### public/ folder layout

```
my-video/
├─ node_modules/
├─ public/
│ ├─ my-image.png
│ ├─ font.woff2
├─ src/
│ ├─ Root.tsx
│ ├─ index.ts
├─ package.json
```

The `public/` folder should always be in the same folder as your package.json that
contains the remotion dependency, even if your Remotion code lives in a subdirectory.

### Example

```
const myImage = staticFile(`/my-image.png`); // "/static-32e8nd/my-image.png"
const font = staticFile(`/font.woff2`); // "/static-32e8nd/font.woff2"
```

You can now load the asset via: `<Img>`, `<Audio>`, `<Video>`, `<OffthreadVideo>`,
`<Html5Audio>`, `<Html5Video>` tags, the Fetch API, `FontFace()`, or any other loader
that supports data fetching via URL.

### Why can't I just pass a string?

- It prevents breaking when deploying your site into a subdirectory of a domain.
- It avoids conflicts with composition names which might share the same name.
- It allows us to make paths framework-agnostic, so your code can work across Remotion,
  Create React App, Next.JS and other frameworks.

### Handling URI-unsafe characters (v4.0.0)

Since v4.0, `staticFile()` encodes the filename using `encodeURIComponent`. Do not encode
the path yourself before passing it (avoids double encoding). Before v4.0, characters
such as `#`, `?` and `&` could break URL parsing.

Use the `getStaticFiles()` API to get a list of available files in the public folder.

---

## getCompositions()

Part of `@remotion/renderer`. Gets a list of compositions defined in a Remotion project
based on a Remotion Bundle by evaluating the Remotion Root. For every composition its
`calculateMetadata()` function is evaluated. If you just want to evaluate one composition
that you want to render, use `selectComposition()`.

The options object signature is available from v4.0.497 and is the only signature in
Remotion 5.0:

```
const bundled = await bundle({entryPoint: resolve('./src/index.ts')});
const compositions = await getCompositions({
  serveUrl: bundled,
  inputProps: {},
});
```

Use the positional signature for versions below v4.0.497; it remains supported through
Remotion v4. Key arguments: `serveUrl` (a bundle from `bundle()` or a URL hosting one),
`inputProps` (JSON object; read from the root via `getInputProps()`; optional in v4.x,
required from v5.0), `puppeteerInstance`, `browserExecutable`, `timeoutInMilliseconds`
(default 30000), `logLevel`, `chromiumOptions`, `chromeMode`, and media cache options.

### Return value

A promise that resolves to an array of available compositions.