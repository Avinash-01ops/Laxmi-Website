from pathlib import Path
from PIL import Image, ImageOps

root = Path('.')
folders = [root/'images/collections', root/'assets/img']

before = 0
after = 0
converted = 0

for folder in folders:
    files = list(folder.rglob('*'))
    for src in files:
        if not src.is_file():
            continue
        ext = src.suffix.lower()
        if ext not in ('.jpg', '.jpeg', '.png', '.webp'):
            continue
        before += src.stat().st_size
        dst = src.with_suffix('.webp') if ext != '.webp' else src
        tmp = src.with_suffix('.opt.tmp.webp')
        try:
            with Image.open(src) as im:
                im = ImageOps.exif_transpose(im)
                if folder.as_posix().endswith('collections'):
                    im.thumbnail((1000, 1000), Image.Resampling.LANCZOS)
                im = im.convert('RGBA' if im.mode in ('RGBA', 'LA') else 'RGB')
                im.save(tmp, 'WEBP', quality=84, method=6)
            if ext == '.webp':
                if tmp.stat().st_size < src.stat().st_size:
                    tmp.replace(src)
                else:
                    tmp.unlink()
            else:
                if tmp.stat().st_size < src.stat().st_size:
                    tmp.replace(dst)
                    src.unlink()
                    converted += 1
                else:
                    tmp.unlink()
                    dst = src
            after += dst.stat().st_size
        except Exception as exc:
            print('SKIP', src, exc)

print('Before: {:.2f} MB'.format(before/1e6))
print('After: {:.2f} MB'.format(after/1e6))
print('Converted JPG/PNG:', converted)
