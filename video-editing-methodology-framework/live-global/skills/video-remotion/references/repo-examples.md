# Repo examples — Remotion

Source: https://github.com/remotion-dev/remotion, `packages/example` directory, captured
as-is (default branch, `main`). These are the official example compositions and render
scripts the Remotion team ships. Installed version in the consumer project: Remotion
`4.0.495`.

Files captured verbatim:
- `packages/example/render.mjs`
- `packages/example/src/Root.tsx` (composition registration patterns; 3143 lines, common
  entries excerpted below)
- `packages/example/src/StillHelloWorld/index.tsx`
- `packages/example/src/Sequence/WidthHeightSequences.tsx`
- `packages/example/src/JumpCuts.tsx`
- `packages/example/src/SubframeAudio/index.tsx`
- `packages/example/src/OffthreadVideoToCanvas/index.tsx`
- `packages/example/src/LoopedOffthreadVideo.tsx`

---

## render.mjs — minimal SSR render pipeline

The canonical Node.js server-side rendering flow: bundle, select, render.

```
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);

const bundled = await bundle({
	entryPoint: require.resolve('./src/index.ts'),
	// If you have a webpack override in remotion.config.ts, pass it here as well.
	webpackOverride: (config) => config,
});

const inputProps = {};

const composition = await selectComposition({
	serveUrl: bundled,
	id: 'MyComp',
	inputProps,
});

console.log('Starting to render composition');

await renderMedia({
	codec: 'h264',
	composition,
	serveUrl: bundled,
	outputLocation: `out/${composition.id}.mp4`,
	chromiumOptions: {
		enableMultiProcessOnLinux: true,
	},
	inputProps,
});

console.log(`Rendered composition ${composition.id}.`);
```

---

## src/StillHelloWorld/index.tsx — a `<Still>` composition

```
import {AbsoluteFill} from 'remotion';

export type StillHelloWorldType = {
	message: string;
};

export const StillHelloWorld: React.FC<StillHelloWorldType> = ({message}) => {
	return (
		<AbsoluteFill
			style={{
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				background: '#ffffffaa',
				fontSize: 100,
			}}
		>
			<div>{message}</div>
		</AbsoluteFill>
	);
};
```

---

## src/Sequence/WidthHeightSequences.tsx — nested `<Sequence>` with width/height

```
import React from 'react';
import {AbsoluteFill, Sequence, useVideoConfig} from 'remotion';

const Inner: React.FC = () => {
	const {width, height} = useVideoConfig();

	return (
		<Sequence width={width / 2} height={height / 2}>
			<AbsoluteFill
				style={{
					backgroundColor: 'blue',
				}}
			/>
		</Sequence>
	);
};

export const WidthHeightSequences: React.FC = () => {
	const {height, width} = useVideoConfig();

	return (
		<Sequence width={width / 2} height={height / 2}>
			<AbsoluteFill
				style={{
					backgroundColor: 'red',
				}}
			>
				<Inner />
			</AbsoluteFill>
		</Sequence>
	);
};
```

---

## src/JumpCuts.tsx — cutting a source into sections with `trimBefore`/`trimAfter`

Implements jump cuts: splits a source video into sections, sums their durations into the
composition length via `calculateMetadata`, and drives an `<OffthreadVideo>` frame by
frame.

```
import React, {useMemo} from 'react';
import {
	CalculateMetadataFunction,
	OffthreadVideo,
	useCurrentFrame,
} from 'remotion';

const fps = 30;

type Section = {
	trimBefore: number;
	trimAfter: number;
};

export const SAMPLE_SECTIONS: Section[] = [
	{trimBefore: 0, trimAfter: 5 * fps},
	{
		trimBefore: 5.2 * fps,
		trimAfter: 10 * fps,
	},
	{
		trimBefore: 13 * fps,
		trimAfter: 18 * fps,
	},
];

type Props = {
	sections: Section[];
};

export const calculateMetadataJumpCuts: CalculateMetadataFunction<Props> = ({
	props,
}) => {
	const durationInFrames = props.sections.reduce((acc, section) => {
		return acc + section.trimAfter - section.trimBefore;
	}, 0);

	return {
		fps,
		durationInFrames,
	};
};

export const JumpCuts: React.FC<Props> = ({sections}) => {
	const frame = useCurrentFrame();

	const cut = useMemo(() => {
		let summedUpDurations = 0;
		for (const section of sections) {
			summedUpDurations += section.trimAfter - section.trimBefore;
			if (summedUpDurations > frame) {
				const trimBefore = section.trimAfter - summedUpDurations;
				const offset = section.trimBefore - frame - trimBefore;

				return {
					trimBefore,
					firstFrameOfSection: offset === 0,
				};
			}
		}

		return null;
	}, [frame, sections]);

	if (cut === null) {
		return null;
	}

	return (
		<OffthreadVideo
			pauseWhenBuffering
			trimBefore={cut.trimBefore}
			// Remotion will automatically add a time fragment to the end of the video URL
			// based on `trimBefore` and `trimAfter`. Opt out of this by adding one yourself.
			// https://www.remotion.dev/docs/videos/media-fragments
			src={`https://remotion.media/BigBuckBunny.mp4#t=0,`}
			// Force Remotion to seek when it jumps even just a tiny bit
			acceptableTimeShiftInSeconds={
				cut.firstFrameOfSection ? 0.000001 : undefined
			}
		/>
	);
};
```

---

## src/SubframeAudio/index.tsx — `<Series>` of audio with fractional frame durations

```
import {Audio} from '@remotion/media';
import {AbsoluteFill, Series, staticFile, useCurrentFrame} from 'remotion';

export const SubframeAudio: React.FC = () => {
	const frame = useCurrentFrame();
	const sine = staticFile('sine-wave.wav');
	const square = staticFile('square-wave.wav');

	return (
		<AbsoluteFill
			style={{
				backgroundColor: '#111',
				color: 'white',
				fontFamily: 'sans-serif',
				fontSize: 40,
				justifyContent: 'center',
				alignItems: 'center',
			}}
		>
			<Series>
				<Series.Sequence durationInFrames={23.5}>
					<Audio src={sine} />
				</Series.Sequence>
				<Series.Sequence durationInFrames={20}>
					<Audio src={square} />
				</Series.Sequence>
			</Series>
			<div
				style={{
					position: 'fixed',
					top: 0,
					left: 0,
					color: 'red',
					fontSize: 60,
				}}
			>
				{frame}
			</div>
		</AbsoluteFill>
	);
};
```

---

## src/OffthreadVideoToCanvas/index.tsx — per-frame `onVideoFrame` canvas processing

```
import {useCallback, useRef} from 'react';
import {AbsoluteFill, OffthreadVideo, useVideoConfig} from 'remotion';

export const OffthreadVideoToCanvas: React.FC = () => {
	const canvas = useRef<HTMLCanvasElement>(null);
	const {width, height} = useVideoConfig();

	const onVideoFrame = useCallback(
		(frame: CanvasImageSource) => {
			if (!canvas.current) {
				return;
			}
			const context = canvas.current.getContext('2d');

			if (!context) {
				return;
			}

			context.drawImage(frame, 0, 0, width, height);
			const imageFrame = context.getImageData(0, 0, width, height);
			const {length} = imageFrame.data;

			// If the pixel is very green, reduce the alpha channel
			for (let i = 0; i < length; i += 4) {
				const red = imageFrame.data[i + 0];
				const green = imageFrame.data[i + 1];
				const blue = imageFrame.data[i + 2];

				imageFrame.data[i + 0] = 255 - red;
				imageFrame.data[i + 1] = 255 - green;
				imageFrame.data[i + 2] = 255 - blue;
			}
			context.putImageData(imageFrame, 0, 0);
		},
		[height, width],
	);

	return (
		<AbsoluteFill style={{}}>
			<AbsoluteFill>
				<OffthreadVideo
					muted
					style={{opacity: 0}}
					src="https://remotion.media/vid1.mp4"
					onVideoFrame={onVideoFrame}
				/>
			</AbsoluteFill>
			<AbsoluteFill>
				<canvas ref={canvas} width={width} height={height} />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
```

---

## src/LoopedOffthreadVideo.tsx — probing a source's duration then looping `<OffthreadVideo>`

Uses `parseMedia()` from `@remotion/media-parser` to discover the source duration, then
wraps an `<OffthreadVideo>` in a `<Loop>` of the measured length.

```
import {mediaParserController, parseMedia} from '@remotion/media-parser';
import React, {useEffect, useState} from 'react';
import {
	cancelRender,
	continueRender,
	delayRender,
	Html5Video,
	Loop,
	OffthreadVideo,
	RemotionOffthreadVideoProps,
	useRemotionEnvironment,
	useVideoConfig,
} from 'remotion';

const LoopedOffthreadVideo: React.FC<RemotionOffthreadVideoProps> = (props) => {
	const [duration, setDuration] = useState<number | null>(null);
	const [handle] = useState(() => delayRender());
	const {fps} = useVideoConfig();

	useEffect(() => {
		const controller = mediaParserController();

		parseMedia({
			src: props.src,
			acknowledgeRemotionLicense: true,
			controller,
			fields: {
				slowDurationInSeconds: true,
			},
		})
			.then(({slowDurationInSeconds}) => {
				setDuration(slowDurationInSeconds);
				continueRender(handle);
			})
			.catch((err) => {
				cancelRender(err);
			});

		return () => {
			continueRender(handle);
			controller.abort();
		};
	}, [handle, props.src]);

	if (duration === null) {
		return null;
	}

	return (
		<Loop durationInFrames={Math.floor(duration * fps)}>
			<OffthreadVideo {...props} />;
		</Loop>
	);
};

export const LoopableOffthreadVideo: React.FC<
	RemotionOffthreadVideoProps & {
		loop?: boolean;
	}
> = ({loop, ...props}) => {
	const env = useRemotionEnvironment();
	if (env.isRendering) {
		if (loop) {
			return <LoopedOffthreadVideo {...props} />;
		}

		return <OffthreadVideo {...props} />;
	}

	return <Html5Video loop={loop} {...props}></Html5Video>;
};
```

---

## src/Root.tsx — composition registration patterns (excerpts)

The example root registers dozens of compositions and stills. The two dominant
registration shapes (with and without `calculateMetadata` / `defaultProps`):

```
<Composition
	id="StillHelloWorld"
	component={StillHelloWorld}
	durationInFrames={300}
	fps={30}
	width={1920}
	height={1080}
	defaultProps={{message: 'Hello world!'}}
/>
```

```
<Composition
	id="JumpCuts"
	component={JumpCuts}
	calculateMetadata={calculateMetadataJumpCuts}
	defaultProps={{
		sections: SAMPLE_SECTIONS,
	}}
/>
```

A `<Still>` registration is the same minus `durationInFrames` and `fps`:

```
<Still
	id="StillZoom"
	component={StillZoom}
	width={1920}
	height={1080}
	defaultProps={{...}}
/>
```

Other showcase entry points in `src/index.ts` reference components by name; the render
entry point is `src/index.ts` (used both by the `bundle()` demo above and the CLI
`remotion render <id>`).