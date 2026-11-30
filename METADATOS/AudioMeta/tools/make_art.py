# Genera el icono de la app y las imágenes del asistente de instalación.
from PIL import Image, ImageDraw, ImageFilter, ImageFont
import os, sys
OUT = sys.argv[1] if len(sys.argv) > 1 else "."
S = 1024

def lerp(a, b, t): return tuple(int(a[i] + (b[i]-a[i])*t) for i in range(3))
C1, C2 = (92, 46, 232), (18, 182, 205)   # violeta -> turquesa

def gradient(w, h, c1, c2, diag=True):
    g = Image.new("RGB", (w, h))
    px = g.load()
    for y in range(h):
        for x in range(w):
            t = ((x / w) * 0.45 + (y / h) * 0.55) if diag else y / h
            px[x, y] = lerp(c1, c2, t)
    return g

def note_layer(size):
    """Corchea doble blanca + etiqueta amarilla, dibujada a 1024 px."""
    L = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(L)
    k = size / 1024
    white = (255, 255, 255, 255)
    # cabezas de nota (elipses inclinadas aproximadas)
    for cx, cy in [(330, 700), (650, 640)]:
        head = Image.new("RGBA", (int(260*k), int(190*k)), (0, 0, 0, 0))
        ImageDraw.Draw(head).ellipse((0, 0, head.width-1, head.height-1), fill=white)
        head = head.rotate(22, expand=True, resample=Image.BICUBIC)
        L.alpha_composite(head, (int(cx*k - head.width/2), int(cy*k - head.height/2)))
    # plicas
    d.rectangle((int(428*k), int(260*k), int(470*k), int(690*k)), fill=white)
    d.rectangle((int(748*k), int(200*k), int(790*k), int(630*k)), fill=white)
    # barra superior
    d.polygon([(int(428*k), int(260*k)), (int(790*k), int(200*k)), (int(790*k), int(305*k)), (int(428*k), int(365*k))], fill=white)
    return L

def tag_layer(size):
    L = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(L)
    k = size / 1024
    yellow = (255, 200, 40, 255)
    pts = [(560, 760), (760, 760), (880, 860), (760, 960), (560, 960)]
    pts = [(int(x*k), int(y*k)) for x, y in pts]
    d.rounded_rectangle((int(540*k), int(745*k), int(790*k), int(975*k)), radius=int(40*k), fill=yellow)
    d.polygon([(int(740*k), int(752*k)), (int(905*k), int(860*k)), (int(740*k), int(968*k))], fill=yellow)
    d.ellipse((int(775*k), int(835*k), int(825*k), int(885*k)), fill=(92, 46, 232, 255))
    return L

def make_icon_image(size=S):
    base = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    grad = gradient(size, size, C1, C2).convert("RGBA")
    mask = Image.new("L", (size, size), 0)
    r = int(size * 0.22)
    ImageDraw.Draw(mask).rounded_rectangle((int(size*0.04), int(size*0.04), int(size*0.96), int(size*0.96)), radius=r, fill=255)
    base.paste(grad, (0, 0), mask)
    # brillo suave arriba
    gloss = Image.new("RGBA", (size, size), (255, 255, 255, 0))
    gd = ImageDraw.Draw(gloss)
    gd.ellipse((-size*0.3, -size*0.75, size*1.3, size*0.42), fill=(255, 255, 255, 34))
    gl = Image.new("RGBA", (size, size), (0, 0, 0, 0)); gl.paste(gloss, (0, 0), mask)
    base = Image.alpha_composite(base, gl)
    # sombra de la nota
    n = note_layer(size)
    sh = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    sh.paste((20, 10, 60, 90), (0, 0), n.split()[3])
    sh = sh.filter(ImageFilter.GaussianBlur(size*0.015))
    base.alpha_composite(sh, (int(size*0.012), int(size*0.02)))
    base.alpha_composite(n, (-int(size*0.04), -int(size*0.02)))
    t = tag_layer(size)
    base.alpha_composite(t)
    return base

icon = make_icon_image()
icon.save(os.path.join(OUT, "res", "AudioMeta.png"))
sizes = [(16, 16), (20, 20), (24, 24), (32, 32), (40, 40), (48, 48), (64, 64), (128, 128), (256, 256)]
icon.save(os.path.join(OUT, "res", "AudioMeta.ico"), sizes=sizes)

# --- Imágenes del asistente NSIS (BMP 24 bits) ---
def font(sz, bold=False):
    for f in (["DejaVuSans-Bold.ttf"] if bold else ["DejaVuSans.ttf"]):
        for d in ["/usr/share/fonts/truetype/dejavu/", ""]:
            try: return ImageFont.truetype(d + f, sz)
            except Exception: pass
    return ImageFont.load_default()

for scale, suffix in [(1, "")]:
    W, H = 164*scale, 314*scale
    wiz = gradient(W, H, C1, C2).convert("RGBA")
    deco = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dd = ImageDraw.Draw(deco)
    for i, rr in enumerate([260, 200, 140]):
        rr *= scale
        dd.ellipse((W//2 - rr, int(H*0.95) - rr, W//2 + rr, int(H*0.95) + rr), outline=(255, 255, 255, 28 + i*8), width=2*scale)
    wiz = Image.alpha_composite(wiz, deco)
    ic = make_icon_image(512).resize((96*scale, 96*scale), Image.LANCZOS)
    wiz.alpha_composite(ic, ((W - ic.width)//2, 92*scale))
    wiz.convert("RGB").save(os.path.join(OUT, "installer", f"wizard{suffix}.bmp"))

    HW, HH = 150*scale, 57*scale
    hdr = Image.new("RGB", (HW, HH), (255, 255, 255)).convert("RGBA")
    ic2 = make_icon_image(512).resize((44*scale, 44*scale), Image.LANCZOS)
    hdr.alpha_composite(ic2, (HW - ic2.width - 8*scale, (HH - ic2.height)//2))
    hdr.convert("RGB").save(os.path.join(OUT, "installer", f"header{suffix}.bmp"))
print("ok")
