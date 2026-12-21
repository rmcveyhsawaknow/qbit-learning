"""Render the optional track recording from the bundled caption script."""

import json
from narrate import (
    CACHE,
    MALE,
    SUFFIX,
    ROOT,
    STYLE,
    RATE,
    SPEED,
    Kokoro,
    ort,
    np,
    pcm,
    fit,
    speak,
    hashlib,
    time,
    os,
    subprocess,
)

source = ROOT / "src/tracks/script.json"
ort.disable_telemetry_events()
opt = ort.SessionOptions()
opt.intra_op_num_threads = int(os.getenv("VOICE_THREADS", "2"))
opt.inter_op_num_threads = 1
# Both voices must play against the same authored cue and seek boundaries.
timing_file = ROOT / "src/tracks/times.json"
shared = json.loads(timing_file.read_text()) if MALE else None
model = None
audio = []
timings = {}
offset = 0
for topic, sentences in json.loads(source.read_text()).items():
    timings[topic] = []
    for i, text in enumerate(sentences):
        phrase = speak(text)
        key = hashlib.sha256(f"{STYLE} {SPEED} {phrase}".encode()).hexdigest()[:14]
        path = CACHE / f"track-{key}.npy"
        before = time.time()
        if not path.exists():
            if model is None:
                session = ort.InferenceSession(
                    str(CACHE / "kokoro-v1.0.int8.onnx"),
                    sess_options=opt,
                    providers=["CPUExecutionProvider"],
                )
                model = Kokoro.from_session(session, str(CACHE / "voices-v1.0.bin"))
            signal, sr = model.create(phrase, voice=STYLE, speed=SPEED, lang="en-us")
            assert sr == RATE
            np.save(path, signal)
        signal = np.load(path)
        duration = shared[topic][i][1] if shared else np.ceil((len(signal) / RATE + 0.85) * 10) / 10
        speech = fit(signal, duration)
        track = np.zeros(round(duration * RATE), dtype=np.float32)
        track[2880 : 2880 + len(speech)] = speech
        audio.append(track)
        timings[topic].append([round(offset, 1), duration])
        offset += duration
        print(topic, i, duration, round(time.time() - before, 2), flush=True)
subprocess.run(
    [
        "ffmpeg",
        "-v",
        "error",
        "-y",
        "-f",
        "f32le",
        "-ar",
        str(RATE),
        "-ac",
        "1",
        "-i",
        "-",
        "-af",
        "highpass=f=65,alimiter=limit=0.93:level=false:latency=1",
        "-c:a",
        "libmp3lame",
        "-b:a",
        "64k",
        str(ROOT / f"src/assets/tracks{SUFFIX}.mp3"),
    ],
    input=pcm(np.concatenate(audio)),
    check=True,
)
if shared:
    assert shared == timings
else:
    timing_file.write_text(json.dumps(timings, indent=2) + "\n")
