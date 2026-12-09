#!/usr/bin/env python3
"""Build the title-card tile for "Open Problems in AI Evaluation".

A plain typographic card: programme name and date at the top, the paper's
title and subtitle in Charter, a strip of the seven taxonomy categories, and
the page's headline figure. Fonts are the site's own self-hosted Charter files
in public/fonts/charter, so the script needs nothing from the network.

Usage (needs Pillow):
    uv run --no-project --with pillow python docs/assets/open-problems-ai-eval-tile/make_tile.py
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
FONTS = ROOT / 'public' / 'fonts' / 'charter'
OUT = ROOT / 'public' / 'images' / 'open-problems-ai-evaluation-2026.png'

W, H = 1200, 675
PAD = 72

BG = (0x14, 0x1B, 0x2D)
INK = (0xF4, 0xF1, 0xEA)
MUTED = (0xA9, 0xB1, 0xC2)
ACCENT = (0xE8, 0xB0, 0x4B)

KICKER = 'INTERNATIONAL PROGRAMME ON AI EVALUATION  ·  DECEMBER 2026'
TITLE = 'Open Problems in AI Evaluation'
SUBTITLE = 'Exploring Sovereign vs AI-mediated Research Agendas'
FOOTER = '39 open problems  ·  7 categories  ·  a participatory research agenda'


def font(style: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONTS / f'charter_{style}.woff2'), size)


def wrap(draw: ImageDraw.ImageDraw, text: str, f: ImageFont.FreeTypeFont, width: int) -> list[str]:
    lines, line = [], ''
    for word in text.split():
        trial = f'{line} {word}'.strip()
        if line and draw.textlength(trial, font=f) > width:
            lines.append(line)
            line = word
        else:
            line = trial
    lines.append(line)
    return lines


def main() -> None:
    img = Image.new('RGB', (W, H), BG)
    draw = ImageDraw.Draw(img)

    draw.rectangle((PAD, PAD, PAD + 64, PAD + 6), fill=ACCENT)
    draw.text((PAD, PAD + 28), KICKER, font=font('bold', 22), fill=MUTED)

    title_f = font('bold', 84)
    y = 210
    for line in wrap(draw, TITLE, title_f, W - 2 * PAD):
        draw.text((PAD, y), line, font=title_f, fill=INK)
        y += 98

    sub_f = font('italic', 38)
    y += 14
    for line in wrap(draw, SUBTITLE, sub_f, W - 2 * PAD):
        draw.text((PAD, y), line, font=sub_f, fill=INK)
        y += 50

    foot_f = font('regular', 26)
    draw.line((PAD, H - PAD - 46, W - PAD, H - PAD - 46), fill=(0x33, 0x3D, 0x55), width=2)
    draw.text((PAD, H - PAD - 26), FOOTER, font=foot_f, fill=ACCENT)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, 'PNG', optimize=True)
    print(f'wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size // 1024} KB)')


if __name__ == '__main__':
    main()
