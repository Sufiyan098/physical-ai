#!/usr/bin/env python3
"""
Simple audiobook generator script.
It supports a `pyttsx3` offline fallback and can be extended to use other engines (Coqui TTS, Google TTS, ElevenLabs)
"""
import argparse
import os
import re
import sys
from pathlib import Path

try:
    import pyttsx3
except Exception:
    pyttsx3 = None
try:
    from pydub import AudioSegment
except Exception:
    AudioSegment = None

def strip_front_matter_and_md(content: str) -> str:
    # remove YAML front matter
    content = re.sub(r'^---[\s\S]*?---', '', content)
    # remove MDX imports (lines starting with import)
    content = re.sub(r'^import .*$', '', content, flags=re.MULTILINE)
    # remove code blocks
    content = re.sub(r'```[\s\S]*?```', '', content)
    # remove headers and markdown formatting
    content = re.sub(r'#', '', content)
    return content.strip()

def synthesize_text_with_pyttsx3(text: str, out_file: Path):
    if pyttsx3 is None:
        raise RuntimeError('pyttsx3 not installed. Install via `pip install pyttsx3`')
    engine = pyttsx3.init()
    engine.setProperty('rate', 150)
    engine.save_to_file(text, str(out_file))
    engine.runAndWait()

def wav_to_mp3(wav_file: Path, mp3_file: Path):
    if AudioSegment is None:
        print('pydub not installed; skipping mp3 conversion for', wav_file)
        return
    try:
        sound = AudioSegment.from_wav(str(wav_file))
        sound.export(str(mp3_file), format='mp3', bitrate='192k')
        print('MP3 written:', mp3_file)
    except Exception as e:
        print('Failed to convert to mp3 for', wav_file, 'reason:', e)

def generate_for_chapter(md_file: Path, out_dir: Path):
    with open(md_file, 'r', encoding='utf-8') as f:
        content = f.read()
    text = strip_front_matter_and_md(content)
    out_file = out_dir / (md_file.stem + '.wav')
    print(f'Generating {out_file}...')
    synthesize_text_with_pyttsx3(text, out_file)
    # Optional MP3
    mp3_file = out_dir / (md_file.stem + '.mp3')
    try:
        wav_to_mp3(out_file, mp3_file)
    except Exception:
        pass
    print('Done')

def find_chapter_files(root: Path):
    return list(root.rglob('chapter-*.md'))

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--all', action='store_true', help='Generate for all chapters')
    parser.add_argument('--chapter', type=str, help='Chapter filename (basename) e.g. chapter-04-sensors')
    parser.add_argument('--out', type=str, default='static/audio', help='Output directory')
    args = parser.parse_args()
    md_root = Path('docs/physical-ai-book')
    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)

    if args.all:
        chapters = find_chapter_files(md_root)
    elif args.chapter:
        candidate = md_root / (args.chapter + '.md')
        if not candidate.exists():
            print('Chapter not found:', candidate)
            sys.exit(1)
        chapters = [candidate]
    else:
        print('Specify --chapter or --all')
        sys.exit(1)

    for ch in chapters:
        generate_for_chapter(ch, out_dir)

if __name__ == '__main__':
    main()
