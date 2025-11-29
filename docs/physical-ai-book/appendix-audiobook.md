---
title: Appendix — Audiobook & Text-to-Speech
sidebar_label: Audiobook
sidebar_position: 99
---

This appendix explains how to add audiobook support to the book site. There are two approaches:

1) Pre-generate audio files (recommended for consistent quality)
2) Use browser TTS (best-effort, client-side fallback)

## A. Pre-generate audio files (recommended)

1. Install a TTS engine:
   - Coqui TTS: https://github.com/coqui-ai/TTS (recommended for high-quality open-source voices)
   - Or use a cloud TTS provider (ElevenLabs, Google Cloud TTS) if you prefer human-grade voices (API keys required).

2. Use the `scripts/generate_audiobook.py` script to generate an MP3 or WAV for each chapter. The script strips MDX frontmatter and will attempt to create clean narration text.

3. Copy the generated audio files to `static/audio/chapter-XX-title.mp3`.

4. The site will automatically show the "Listen" button (for chapters that include an `AudioPlayer` component). Users can stream or download the file directly.

## B. Browser TTS (fallback)

Chapters include a client-side `AudioPlayer` that uses the SpeechSynthesis API when no pre-generated audio file is present. This provides immediate listening without any generation step, but the voice and quality depend on the user's browser and OS.

## C. `generate_audiobook.py` (requirements)
- Python 3.10+
- Optional: `TTS` (coqui-tts) or `gTTS` for online TTS. The script supports `pyttsx3` (offline) and `coqui-tts`.

## D. How to use

1. In a Python virtual environment, install dependencies (example for `pyttsx3`):

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install pyttsx3 pydub
# If you plan to use Coqui TTS:
pip install TTS
```

2. Generate audio for a specific chapter or all chapters:

```powershell
python scripts/generate_audiobook.py --chapter "chapter-04-sensors"
python scripts/generate_audiobook.py --all
```

3. Copy the generated file into the `static/audio` folder, or use the script option `--out static/audio/` to place files there directly.

## E. Notes & Best Practices
- Use small sentence breaks and SSML (if your TTS provider supports it) to achieve natural pacing.
- For reviewed audio suitable for judges, use a high-quality cloud TTS voice (ElevenLabs/Google) and manually verify before publishing.
- Be mindful of licensing and voice model terms if you use third-party TTS.

---
