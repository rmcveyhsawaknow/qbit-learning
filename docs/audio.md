# Listening guide

Calm voice uses a locally synthesized American English performance of the 113 film cues. The player makes one local MP3 request and seeks within a Blob, including on basic preview servers without byte ranges. The standalone HTML embeds the recording. The lesson clock continues if audio is unavailable. No text leaves the browser for speech.

For a listening check on an iPhone, use the phone speaker and then headphones. Tap Play. Listen for the pause after “off or on.” Scrub to 05:20 for the interfering arrows and 12:10 for the signed comparison. Listen for clipped words or distracting jumps in loudness. Pause, change the voice, and replay the beat. Try 0.75×, 1×, 2× and 4×. Confirm the last switches to captions. Lock the screen and return. If iOS suspended audio, pause and press Play to reauthorize it.

## Regenerate the track

Only authors changing the spoken script need these optional tools. Install Python 3.11, FFmpeg and kokoro-onnx 0.6.1 in an isolated environment. Put kokoro-v1.0.int8.onnx and voices-v1.0.bin from [the upstream release](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) in a cache directory outside the repository. Run `npm run transcript` and then `python3 scripts/narrate.py /path/to/cache`. The script caches phrases, expands pronounced symbols, adjusts only lines that overrun their cue, normalizes levels and encodes a single track. Review the result before committing it.

Speech was generated locally with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0), using the stock af_heart voice. The app ships only the audio output. Neither model weights nor synthesis dependencies are required to play the film.

## Short lessons and industry voiceovers

The learning tracks use the same local voice, speaking pace, normalization and limiter as the full film. The separate 64 kbps mono file contains 104 cues. The browser fetches it on opening the chooser. The offline edition embeds both recordings. Each industry plays its own introduction, a shared five-cue demonstration and its own closing comparison. The original film has a separate clock and retains its playhead while the chooser is open.

After editing `src/tracks/script.json`, run `python3 scripts/track_audio.py /path/to/cache` using the same model files as above. Commit the updated `src/assets/tracks.mp3` and `src/tracks/times.json` together. Read [the authoring notes](tracks.md) for the timing and validation steps.
