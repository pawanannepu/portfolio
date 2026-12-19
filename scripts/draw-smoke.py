"""Draws src/assets/smoke.png, the moving smoke and glowing tip of the cigarette on Home.

Run it by hand when the portrait changes. It needs Pillow:  python3 scripts/draw-smoke.py

The sheet is a row of frames that lie over the portrait, pixel for pixel. A frame holds the smoke
and the tip, plus the red background where the portrait's own smoke has to disappear. The rest is transparent.
The first frame is the portrait as it was drawn. src/styles/global.css plays the frames, and repeats
the numbers for the box and the frame count.
"""

from math import pi, sin
from pathlib import Path

from PIL import Image, ImageColor

ASSETS = Path(__file__).parent.parent / "src/assets"
LEFT, TOP, WIDTH, HEIGHT = 44, 22, 18, 26  # the box around the smoke and the tip
RISE = 24  # how high a puff gets, at one pixel a frame
FRAMES = 2 * RISE  # the smoke passes twice

# The puffs in the portrait, from the cigarette up: x, y and how many pixels wide
PUFFS = [
    (47, 45, 1), (48, 43, 2), (48, 41, 1), (49, 39, 1), (51, 38, 2), (52, 36, 1), (51, 34, 1),
    (52, 32, 2), (54, 31, 1), (55, 29, 1), (54, 27, 2), (56, 25, 1), (57, 23, 1),
]  # fmt: skip
START_X, START_Y = 47, 45
SLOPE = 10 / 22  # how far the smoke drifts to the right for each pixel it rises
SWAY = 2  # how far the top swings to each side

# The tip of the cigarette, in the four ember colors of design/DESIGN.md
TIP = [(44, 46), (45, 46), (44, 47), (45, 47)]
DARK, RED, ORANGE, YELLOW = "#c8461e", "#ff3c1e", "#ff7828", "#ffd25a"
HIGH = [YELLOW, ORANGE, ORANGE, YELLOW]
DRAWN = [ORANGE, RED, DARK, YELLOW]  # as in the portrait
LOW = [DARK, DARK, DARK, ORANGE]

portrait = Image.open(ASSETS / "avatar.png").convert("RGBA")
background = Image.open(ASSETS / "noise.png").convert("RGBA")


def smoke(frame):
    """The smoke pixels of one frame, as {(x, y): color}."""
    pixels = {}
    for x, y, wide in PUFFS:
        risen = (START_Y - y + frame) % RISE
        curl = x - START_X - SLOPE * (START_Y - y)  # keeps the waves of the drawing
        swing = SWAY * (risen / RISE) * sin(2 * pi * frame / FRAMES)
        now_x, now_y = round(START_X + SLOPE * risen + curl + swing), START_Y - risen
        grey = 235 if now_y >= 36 else 200
        pixels[now_x, now_y] = (grey, grey, grey, 255)
        if wide == 2:
            pixels[now_x + 1, now_y] = (215, 215, 215, 255)
    return pixels


def tip(frame):
    """The tip in one frame: it flares when a thick puff leaves it, then cools until the next."""
    leaves = [y - START_Y for _, y, wide in PUFFS if wide == 2]
    since = min((frame - leave) % RISE for leave in leaves)
    until = min((leave - frame) % RISE for leave in leaves)
    glow = HIGH if since < 2 else DRAWN if since == 2 or until == 1 else LOW
    return {spot: ImageColor.getcolor(color, "RGBA") for spot, color in zip(TIP, glow)}


drawn = smoke(0)
for spot, color in (drawn | tip(0)).items():
    assert portrait.getpixel(spot) == color, f"The portrait looks different at {spot}"

sheet = Image.new("RGBA", (WIDTH * FRAMES, HEIGHT))
for frame in range(FRAMES):
    now = smoke(frame)
    for x, y in now:
        free = (x, y) in drawn or portrait.getpixel((x, y)) == background.getpixel((x, y))
        assert free, f"The smoke covers the figure at {x}, {y} in frame {frame}"
        assert LEFT <= x < LEFT + WIDTH and TOP <= y < TOP + HEIGHT
    red = {spot: background.getpixel(spot) for spot in drawn}
    for (x, y), color in (red | now | tip(frame)).items():
        sheet.putpixel((frame * WIDTH + x - LEFT, y - TOP), color)
sheet.save(ASSETS / "smoke.png", optimize=True)
