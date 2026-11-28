from PIL import Image, ImageDraw, ImageFont
import math
import os


WIDTH = 1584
HEIGHT = 396
image = Image.new("RGB", (WIDTH, HEIGHT), (10, 18, 31))
pixels = image.load()

for y in range(HEIGHT):
    for x in range(WIDTH):
        edge = min(1, x / 900)
        curve = max(0, 1 - math.sqrt(((x - 1180) / 620) ** 2 + ((y - 198) / 350) ** 2))
        pixels[x, y] = (
            int(10 + 18 * curve + 4 * edge),
            int(18 + 34 * curve + 8 * edge),
            int(31 + 76 * curve + 18 * edge),
        )

draw = ImageDraw.Draw(image, "RGBA")

font_regular = r"C:\Windows\Fonts\segoeui.ttf"
font_semibold = r"C:\Windows\Fonts\seguisb.ttf"
font_bold = r"C:\Windows\Fonts\segoeuib.ttf"
fallback = font_regular


def font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.truetype(fallback, size)


title_font = font(font_bold, 66)
subtitle_font = font(font_semibold, 28)
small_font = font(font_regular, 20)
label_font = font(font_semibold, 17)

draw.rounded_rectangle((420, 64, 429, 292), radius=5, fill=(56, 189, 248, 255))
draw.text((460, 72), "YASSER", font=title_font, fill=(248, 250, 252, 255))
draw.text((460, 145), "AL-SAMAN", font=title_font, fill=(248, 250, 252, 255))

draw.text(
    (462, 230),
    "SOFTWARE ENGINEER  /  FULL-STACK DEVELOPER",
    font=subtitle_font,
    fill=(186, 203, 224, 255),
)

labels = ["React", "Next.js", "Node.js", "Flutter", "Supabase"]
x = 462
for index, label in enumerate(labels):
    box = draw.textbbox((0, 0), label, font=label_font)
    width = box[2] + 34
    fill = (23, 54, 82, 235)
    draw.rounded_rectangle(
        (x, 282, x + width, 322),
        radius=20,
        fill=fill,
        outline=(76, 161, 204, 255),
        width=1,
    )
    draw.text((x + 17, 291), label, font=label_font, fill=(226, 232, 240, 255))
    x += width + 12

cx = 1190
cy = 198

for radius, alpha in [(250, 18), (190, 28), (130, 38)]:
    draw.ellipse(
        (cx - radius, cy - radius, cx + radius, cy + radius),
        outline=(82, 163, 210, alpha),
        width=2,
    )

nodes = [
    (1190, 198, "REACT", 78),
    (1355, 112, "NODE", 58),
    (1378, 270, "SQL", 58),
    (1038, 294, "FLUTTER", 68),
    (1012, 91, "CISCO", 60),
]

for nx, ny, name, radius in nodes:
    draw.line((cx, cy, nx, ny), fill=(73, 145, 184, 100), width=2)
    draw.ellipse(
        (nx - radius / 2, ny - radius / 2, nx + radius / 2, ny + radius / 2),
        fill=(12, 38, 65, 230),
        outline=(56, 189, 248, 220),
        width=2,
    )
    box = draw.textbbox((0, 0), name, font=small_font)
    tw = box[2] - box[0]
    draw.text((nx - tw / 2, ny - 12), name, font=small_font, fill=(232, 244, 250, 255))

draw.ellipse((1162, 170, 1218, 226), fill=(56, 189, 248, 255))
draw.ellipse((1174, 182, 1206, 214), fill=(248, 250, 252, 255))

draw.rounded_rectangle((128, 90, 326, 306), radius=99, fill=(248, 250, 252, 18))
draw.rounded_rectangle((146, 108, 308, 288), radius=81, outline=(56, 189, 248, 190), width=3)

output = os.path.join(os.path.dirname(__file__), "linkedin-banner.png")
image.save(output)
print(output)
