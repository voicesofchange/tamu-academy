"""Render every lesson illustration to public/media/data-story/figures/<name>.png."""
import os
import sys

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from PIL import Image

sys.path.insert(0, os.path.dirname(__file__))
import figures  # noqa: E402

OUT = os.path.join(figures.ROOT, 'public', 'media', 'data-story', 'figures')
os.makedirs(OUT, exist_ok=True)
names = sys.argv[1:] or [n for n in figures.FIGS if n not in ('merge-anim', 'declutter')]
for name in names:
    fig = plt.figure(figsize=(19.2, 10.8), dpi=100)
    figures.FIGS[name](fig, 1.0)
    tmp = os.path.join(OUT, f'.{name}.tmp.png')
    fig.savefig(tmp, dpi=100, facecolor=fig.get_facecolor())
    plt.close(fig)
    img = Image.open(tmp).convert('RGB').resize((1600, 900), Image.LANCZOS)
    img = img.quantize(colors=160, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    img.save(os.path.join(OUT, f'{name}.png'), optimize=True)
    os.remove(tmp)
    print(name, os.path.getsize(os.path.join(OUT, f'{name}.png')) // 1024, 'KB')
