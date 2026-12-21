"""Optional offline authoring tool. Runtime playback uses the committed recording."""

from pathlib import Path
import os, wave, re, subprocess, time, hashlib, sys
import numpy as np
import onnxruntime as ort
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parents[1]
CACHE = Path(sys.argv[1]).resolve()
RATE = 24000
MALE = "--male" in sys.argv[2:]
STYLE = "am_michael" if MALE else "af_heart"
SPEED = 0.87 if MALE else 0.79
SUFFIX = "-male" if MALE else ""
lines = (ROOT / "docs/english.vtt").read_text().strip().split("\n\n")[1:]


def seconds(timestamp):
    h, m, s = timestamp.split(":")
    return float(h) * 3600 + float(m) * 60 + float(s)


def speak(text):
    terms = {
        "qubit": "cue bit",
        "qubits": "cue bits",
        "Bloch": "Block",
        "Hadamard": "Hadamard",
        "phi": "fye",
        "psi": "sigh",
        "TypeScript": "Type Script",
        "Euler": "Oiler",
        "Bernoulli": "Bernooli",
        "V Q L S": "vee cue ell ess",
        "Z": "zee",
        "X": "ex",
        "Y": "why",
        "H": "aitch",
        "K": "kay",
        "w": "double you",
        "f": "eff",
        "u": "you",
        "L": "ell",
        "E": "ee",
        "P": "pee",
    }
    return re.sub(
        r"\b\w+\b", lambda m: terms.get(m.group(), m.group()), text.replace("’", "'")
    )


def save(path, arr):
    with wave.open(str(path), "wb") as w:
        w.setparams((1, 2, RATE, 0, "NONE", ""))
        w.writeframes(np.int16(np.clip(arr, -1, 1) * 32767).tobytes())


def pcm(a):
    return np.asarray(a, dtype="<f4").tobytes()


def fit(a, duration):
    # Only compress a cue if it would overlap the following cue.
    available = int((duration - 0.30) * RATE)
    if a.size > available:
        rate = a.size / available
        a = np.frombuffer(
            subprocess.run(
                [
                    "ffmpeg",
                    "-v",
                    "error",
                    "-f",
                    "f32le",
                    "-ar",
                    str(RATE),
                    "-ac",
                    "1",
                    "-i",
                    "-",
                    "-af",
                    f"atempo={rate:.5f}",
                    "-f",
                    "f32le",
                    "-",
                ],
                input=pcm(a),
                capture_output=True,
                check=True,
            ).stdout,
            dtype="<f4",
        ).copy()
    if (
        a.size > int((duration - 0.05) * RATE)
        or a.size < 0.55 * RATE
        or not np.isfinite(a).all()
    ):
        raise ValueError("Invalid cue length or signal")
    a[:240] *= np.linspace(0, 1, 240)
    a[-480:] *= np.linspace(1, 0, 480)
    return a * min(
        0.105 / max(np.sqrt(np.mean(a * a)), 0.0001), 0.91 / np.max(np.abs(a))
    )


def run():
    ort.disable_telemetry_events()
    opt = ort.SessionOptions()
    opt.intra_op_num_threads = int(os.getenv("VOICE_THREADS", "2"))
    opt.inter_op_num_threads = 1
    model = None
    track = np.zeros(RATE * 960, dtype=np.float32)
    for j, block in enumerate(lines):
        name, interval, text = block.splitlines()
        start, end = map(seconds, interval.split(" --> "))
        phrase = speak(text)
        key = hashlib.sha256(f"{STYLE} {SPEED} {phrase}".encode()).hexdigest()[:10]
        path = CACHE / f"{name}-{key}.npy"
        before = time.time()
        if not path.exists():
            if not model:
                session = ort.InferenceSession(
                    str(CACHE / "kokoro-v1.0.int8.onnx"),
                    sess_options=opt,
                    providers=["CPUExecutionProvider"],
                )
                model = Kokoro.from_session(session, str(CACHE / "voices-v1.0.bin"))
            signal, sr = model.create(phrase, voice=STYLE, speed=SPEED, lang="en-us")
            assert sr == RATE
            np.save(path, signal)
        raw = np.load(path)
        a = fit(raw, end - start)
        offset = int((start + 0.045) * RATE)
        track[offset : offset + len(a)] = a
        save(CACHE / f"{name}{SUFFIX}.wav", a)
        print(
            j + 1,
            name,
            round(raw.size / RATE, 2),
            round(a.size / RATE, 2),
            "of",
            end - start,
            round(time.time() - before, 2),
            flush=True,
        )
    target = ROOT / f"src/assets/narration{SUFFIX}.mp3"
    target.parent.mkdir(parents=True, exist_ok=True)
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
            "72k",
            str(target),
        ],
        input=pcm(track),
        check=True,
    )


if __name__ == "__main__":
    run()
