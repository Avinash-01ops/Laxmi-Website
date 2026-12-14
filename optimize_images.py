from PIL import Image, ImageOps
from pathlib import Path
import glob
import os
import re
import urllib.request
import hashlib

root = Path('.')

collection_before = 0
collection_after = 0
for src in sorted(root.glob('images/collections/**/*.jpg')):
    collection_before += src.stat().st_size
    dst = src.with_suffix('.webp')
    try:
        with Image.open(src) as im:
            im = ImageOps.exif_transpose(im).convert('RGB')
            im.thumbnail((1000, 1000), Image.Resampling.LANCZOS)
            im.save(dst, 'WEBP', quality=84, method=6)
        collection_after += dst.stat().st_size
        if dst.stat().st_size < src.stat().st_size:
            src.unlink()
    except Exception as exc:
        print('SKIP collection', src, exc)

asset_before = 0
asset_after = 0
for src in sorted(root.glob('assets/img/*.webp')):
    asset_before += src.stat().st_size
    tmp = src.with_suffix('.tmp.webp')
    try:
        with Image.open(src) as im:
            im = ImageOps.exif_transpose(im).convert('RGBA' if im.mode in ('RGBA', 'LA') else 'RGB')
            im.save(tmp, 'WEBP', quality=82, method=6)
        if tmp.stat().st_size < src.stat().st_size:
            tmp.replace(src)
        else:
            tmp.unlink()
        asset_after += src.stat().st_size
    except Exception as exc:
        print('SKIP asset', src, exc)

outdir = root / 'assets/img/optimized'
outdir.mkdir(parents=True, exist_ok=True)
url_map = {}
text_files = [root / 'index.html', root / 'assets/js/main.js']
pattern = r'https://images\.weserv\.nl/\?url=[^\'\"\s<>]+'

for tf in text_files:
    text = tf.read_text(encoding='utf-8')
    for url in sorted(set(re.findall(pattern, text))):
        if url in url_map:
            continue
        h = hashlib.sha1(url.encode('utf-8')).hexdigest()[:12]
        dst = outdir / ('external-' + h + '.webp')
        try:
            if not dst.exists():
                req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
                with urllib.request.urlopen(req, timeout=30) as resp:
                    data = resp.read()
                tmp = outdir / ('external-' + h + '.download')
                tmp.write_bytes(data)
                with Image.open(tmp) as im:
                    im = ImageOps.exif_transpose(im).convert('RGB')
                    im.thumbnail((1200, 1200), Image.Resampling.LANCZOS)
                    im.save(dst, 'WEBP', quality=82, method=6)
                tmp.unlink()
            url_map[url] = dst.as_posix()
            print('LOCALIZED', url[:70], dst.stat().st_size)
        except Exception as exc:
            print('SKIP external', url[:90], exc)

for tf in text_files:
    text = tf.read_text(encoding='utf-8')
    for url, local in url_map.items():
        text = text.replace(url, local)
    tf.write_text(text, encoding='utf-8')

for tf in [root / 'assets/js/main.js', root / 'index.html', root / 'images/collections/manifest.json']:
    text = tf.read_text(encoding='utf-8')
    text = re.sub(r'(images/collections/[\w-]+/[\w-]+)\.jpg', r'\1.webp', text)
    tf.write_text(text, encoding='utf-8')

print('Collection JPG: {:.2f} MB -> WebP: {:.2f} MB'.format(collection_before / 1e6, collection_after / 1e6))
print('Existing assets: {:.2f} MB -> {:.2f} MB'.format(asset_before / 1e6, asset_after / 1e6))
print('Localized external images:', len(url_map))
