# Listening guide

Choose a voice in the film controls or at the top of Learning tracks or the photon lab. The setting applies to the film and all lessons. The hands-on lab stays quiet. The browser saves the selection and last audible voice on this device when storage is available.

- **Calm female** and **Calm male** are locally synthesized American English recordings. The two performances share every cue boundary. Both are included in the standalone download.
- **System voice** uses a local English speech voice. Captions take over if there is no such voice, speech falls behind or speed exceeds 1.5×.
- **Captions only** keeps the text visible and silences narration. Press the speaker button to restore the previous voice. At 4× all modes use captions.

## Continuous playback

One media element serves both the film and short lessons. A tap starts the selected recording immediately, including when the browser has deferred loading metadata. In recorded mode the lesson reads its time from the audio. A slow frame, a buffering pause or a change of caption cannot trigger a corrective seek. If playback fails or stops advancing for eight seconds, the lesson continues with captions. Pause and press Play to retry.

The 16-minute film contains 113 cues. The short lesson recording contains 104 cues. An industry lesson joins its introduction to a shared five-cue demonstration and its own conclusion. The player seeks at these edits and on explicit navigation. If a preview server cannot serve byte ranges, the player loads a seekable copy in the same format as the offline edition. The film retains its own time while the lesson selector is open.

## iPhone listening check

1. Open the app in Safari, tap Play once and listen through “Now watch two runs.” Check that words continue through the caption change without skipping or repeating. Try the phone speaker and headphones.
2. Switch between both calm voices during playback. Scrub to 05:20 and 12:10, pause and replay a beat. Try 0.75×, 1×, 2× and 4×. Confirm the last switches to captions.
3. Open Learning tracks, choose Healthcare under Industries and listen from the hospital introduction into the shared example. Change voices and return to the film. Check that the voice persists after a reload.
4. Lock and unlock the phone. If iOS suspended playback, pause and press Play to reauthorize it.

## Regenerate the recordings

Only authors editing spoken text need these tools. Install Python 3.11 or 3.12, FFmpeg and kokoro-onnx 0.6.1 in an isolated environment. Put `kokoro-v1.0.int8.onnx` and `voices-v1.0.bin` from the [upstream release](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) in a cache directory outside the repository.

```sh
npm run transcript
python3 scripts/narrate.py /path/to/cache
python3 scripts/narrate.py /path/to/cache --male
python3 scripts/track_audio.py /path/to/cache
python3 scripts/track_audio.py /path/to/cache --male
```

The scripts expand pronounced symbols, cache phrases, adjust lines that overrun a cue and normalize levels. The first short lesson pass writes `src/tracks/times.json`. The male pass uses those exact timings. Review both performances and commit the matching MP3s and timestamps together. See [track authoring notes](tracks.md).

The voices use [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0) with the stock `af_heart` and `am_michael` voices. The app ships only the rendered audio. No model installation or external speech service is needed.
