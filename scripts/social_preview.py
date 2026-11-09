"""Rebuild the original stationery social artwork; Pillow is only needed to regenerate it."""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path

root = Path(__file__).resolve().parents[1]
image = Image.new('RGB', (1200, 630), '#F8F5EF')
draw = ImageDraw.Draw(image)
font_root = Path('C:/Windows/Fonts')
def font(name, size):
    return ImageFont.truetype(str(font_root / name), size)
def centered(text, y, face, color='#34352F'):
    box = draw.textbbox((0, 0), text, font=face)
    draw.text(((1200-(box[2]-box[0]))/2, y), text, font=face, fill=color)

draw.rectangle((29, 29, 1170, 600), outline='#D8D8CB', width=1)
centered('A  G R A D U A T I O N  I N V I T A T I O N', 73, font('arial.ttf', 13), '#66685B')
centered('Elegant Memories', 119, font('georgiai.ttf', 86), '#52604A')
centered('A Chapter to Remember', 232, font('georgia.ttf', 23), '#66685B')
# An original layered stationery envelope, with sage seal.
draw.rounded_rectangle((438, 352, 770, 534), radius=2, fill='#E6DFD1')
draw.rectangle((435, 340, 765, 520), fill='#EDE3D5', outline='#D8CCB7')
draw.polygon(((435, 340), (600, 448), (765, 340)), fill='#F6EFE3')
draw.line(((435, 520), (560, 430)), fill='#D9CDB9', width=1)
draw.line(((765, 520), (640, 430)), fill='#D9CDB9', width=1)
draw.ellipse((577, 422, 623, 468), fill='#8F9B87', outline='#9CA68F', width=3)
draw.text((584, 427), 'em', font=font('georgiai.ttf', 22), fill='#F8F5EF')
centered('WITH LOVE & GRATITUDE', 560, font('arial.ttf', 10), '#66685B')
# Botanical sprig.
draw.line(((809, 505), (813, 445), (835, 391), (846, 322)), fill='#8F9B87', width=2)
for x, y, direction in [(815, 457, -1), (826, 420, 1), (838, 370, -1), (845, 335, 1)]:
    draw.ellipse((x-28 if direction<0 else x, y-24, x if direction<0 else x+28, y), outline='#8F9B87', width=2)
image.save(root / 'public/social-preview.png', optimize=True)
