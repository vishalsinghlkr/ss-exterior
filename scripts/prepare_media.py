"""Prepare the client's supplied media for local, static website delivery.

Original photographs are only converted to WebP; the featured editorial image
was separately refined with the image-generation tool. Originals stay intact.
"""
from pathlib import Path
import json
import re
import subprocess
import urllib.request
from PIL import Image, ImageOps
import imageio_ffmpeg

ROOT = Path(__file__).resolve().parent.parent
DOWNLOADS = Path(r"E:\Downloads")
IMAGES = ROOT / "public/images/refined"
MEDIA = ROOT / "public/media"
FONTS = ROOT / "public/fonts"
for directory in (IMAGES, MEDIA, FONTS):
    directory.mkdir(parents=True, exist_ok=True)

photos = {
    "curved-residence-original": "project-curved-facade-lighting - Copy.jpg",
    "timber-villa": "project-villa-dark-soffits - Copy.jpg",
    "woodland-bungalow": "project-bungalow-wood-louvers - Copy.jpg",
    "linear-residence": "project-residential-elevation-3story.jpg",
    "fluted-interior": "project-interior-fluted-wall.jpg",
    "dualtone-interior": "project-interior-dualtone-louvers.jpg",
    "charcoal-residence": "project-charcoal-louver-elevation.jpg",
}
manifest = {}
for name, source in photos.items():
    with Image.open(DOWNLOADS / source) as image:
        image = ImageOps.exif_transpose(image).convert("RGB")
        image.save(IMAGES / f"{name}.webp", "WEBP", quality=88, method=6)
        manifest[name] = {"source": source, "width": image.width, "height": image.height, "treatment": "original photograph, WebP delivery encoding"}

featured = Path(r"C:\Users\amank\.codex\generated_images\01a2b817-e9c4-7091-b670-b3d89b613b42\exec-2053bd78-384e-473c-883e-b1b62d3ad0e1.png")
with Image.open(featured) as image:
    image.convert("RGB").save(IMAGES / "curved-residence-editorial.webp", "WEBP", quality=91, method=6)
manifest["curved-residence-editorial"] = {"source": photos["curved-residence-original"], "treatment": "AI-refined editorial architectural visual; original retained in the project gallery"}

for name, source in {"brand-campaign": "Modern Facades, Timeless Landmarks - Copy.png", "facade-campaign": "Modern Architectural Facade Showcase-1 - Copy.png"}.items():
    with Image.open(DOWNLOADS / source) as image:
        image.convert("RGB").save(IMAGES / f"{name}.webp", "WEBP", quality=87, method=6)

font_specs = [("manrope-regular", "Manrope:wght@400"), ("manrope-medium", "Manrope:wght@500"), ("manrope-bold", "Manrope:wght@700"), ("cormorant-regular", "Cormorant+Garamond:wght@400"), ("cormorant-italic", "Cormorant+Garamond:ital,wght@1,400")]
for name, family in font_specs:
    destination = FONTS / f"{name}.ttf"
    if not destination.exists():
        css = urllib.request.urlopen("https://fonts.googleapis.com/css2?family=" + family + "&display=swap", timeout=30).read().decode()
        url = re.search(r"src: url\(([^)]+)\)", css).group(1)
        destination.write_bytes(urllib.request.urlopen(url, timeout=30).read())
for family in ("manrope", "cormorantgaramond"):
    license_file = FONTS / f"{family}-OFL.txt"
    if not license_file.exists():
        license_file.write_bytes(urllib.request.urlopen(f"https://raw.githubusercontent.com/google/fonts/main/ofl/{family}/OFL.txt", timeout=30).read())
print("Photographs and locally hosted fonts prepared.", flush=True)

ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
videos = [("brand-film", "adobe_exterior_video.mp4", 7), ("project-film", "SS Exterior - WhatsApp Status.mp4", 10)]
for name, source, poster_time in videos:
    destination = MEDIA / f"{name}.mp4"
    if not destination.exists():
        subprocess.run([ffmpeg, "-hide_banner", "-loglevel", "error", "-i", str(DOWNLOADS / source), "-vf", "scale=720:-2", "-c:v", "libx264", "-preset", "fast", "-crf", "25", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", str(destination)], check=True)
    subprocess.run([ffmpeg, "-hide_banner", "-loglevel", "error", "-y", "-ss", str(poster_time), "-i", str(destination), "-frames:v", "1", "-q:v", "2", str(MEDIA / f"{name}-poster.jpg")], check=True)
    print(f"{name}: {destination.stat().st_size / 1024 / 1024:.1f} MiB", flush=True)
(IMAGES / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
