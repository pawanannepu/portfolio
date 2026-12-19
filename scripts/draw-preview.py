"""Draws src/assets/og.png, the card that appears when someone shares a link to the site.

Run it by hand when the portrait, the name, the first job title or the sentence on Home changes.
It needs Pillow:  python3 scripts/draw-preview.py

It is Home as a still picture: one pixel size for the name and the portrait, and the portrait's own
background tiled behind both. The words come from src/site.ts and src/pages/index.astro.
"""

import re
from pathlib import Path
from textwrap import wrap

from PIL import Image, ImageDraw, ImageFont

SRC = Path(__file__).parent.parent / "src"
ASSETS = SRC / "assets"
RED, BLACK, WHITE, EMBER = "#e21e22", "#080808", "#f5f5f5", "#ffd25a"

WIDTH, HEIGHT = 1200, 630  # the size every app expects
PX = 9  # one pixel of the portrait, and of the letters in the name
FLOOR = 8  # the black line at the bottom
HAIR, SHOULDER, FIGURE = 3, 5, 54  # in the portrait: first row, first column, width of the figure
LETTERS = 47  # the widest word of the name, in font pixels
GAP = 72
SIZE, ROW, PAD = 30, 46, 10  # the text below the name


def find(pattern, file):
    match = re.search(pattern, (SRC / file).read_text(encoding="utf-8"))
    assert match, f"{file} no longer matches {pattern}"
    return match[1]


author = find(r'author = "(.+?)"', "site.ts")
job = find(r'jobTitles = \[\s*"(.+?)"', "site.ts")
line = find(r'class="line">\s*<span>(.+?)</span>', "pages/index.astro")

left = (WIDTH - (LETTERS + FIGURE) * PX - GAP) // 2
portrait_x = left + LETTERS * PX + GAP - SHOULDER * PX
portrait_y = HEIGHT - FLOOR - 64 * PX
top = portrait_y + HAIR * PX


def enlarged(name):
    image = Image.open(ASSETS / name).convert("RGB")
    return image.resize((64 * PX, 64 * PX), Image.Resampling.NEAREST)


card = Image.new("RGB", (WIDTH, HEIGHT), RED)
noise = enlarged("noise.png")
for x in range(portrait_x % (64 * PX) - 64 * PX, WIDTH, 64 * PX):
    for y in range(portrait_y % (64 * PX) - 64 * PX, HEIGHT, 64 * PX):
        card.paste(noise, (x, y))
card.paste(enlarged("avatar.png"), (portrait_x, portrait_y))
draw = ImageDraw.Draw(card)

# The name, without smoothing, so every font pixel is a whole square. Its capitals start at `top`.
jersey = ImageFont.truetype(ASSETS / "fonts/jersey-10.woff2", PX * 56 / 3)
draw.fontmode = "1"
for row, word in enumerate(author.split()):
    draw.text((left, top + (10 + 12 * row) * PX), word, BLACK, jersey, anchor="ls")

mono = ImageFont.truetype(ASSETS / "fonts/mplus-1-code-500.woff2", SIZE)
draw.fontmode = "L"
y = top + 12 * len(author.split()) * PX + 32
draw.text((left, y), job, WHITE, mono, anchor="lm")
y += ROW + 4
for words in wrap(line, 30):
    end = left + draw.textlength(words, mono) + 2 * PAD
    draw.rectangle((left, y - ROW // 2, end - 1, y + ROW // 2 - 1), BLACK)
    draw.text((left + PAD, y), words, EMBER, mono, anchor="lm")
    y += ROW

draw.rectangle((0, HEIGHT - FLOOR, WIDTH, HEIGHT), BLACK)
card.save(ASSETS / "og.png", optimize=True)
