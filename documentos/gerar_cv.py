"""Gera os PDFs do currículo (assets/cv/) a partir de curriculo-pt.md e curriculo-en.md, pelo Edge sem janela.
Uso: python documentos/gerar_cv.py   (Python 3, sem bibliotecas externas)
Trechos entre [colchetes] saem marcados em amarelo: são lacunas a preencher antes de publicar."""
import html, pathlib, re, subprocess, tempfile

RAIZ = pathlib.Path(__file__).resolve().parent.parent
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
SAIDAS = {"curriculo-pt.md": ("curriculo-pt.pdf", "pt-BR"), "curriculo-en.md": ("resume-en.pdf", "en")}

CSS = """
@page { size: A4; margin: 14mm 15mm; }
* { box-sizing: border-box; }
body { font: 10pt/1.42 "Segoe UI", Arial, sans-serif; color: #1b1f23; margin: 0; }
h1 { font-size: 21pt; letter-spacing: .02em; margin: 0; color: #111; }
.cargo { font-weight: 600; color: #0f766e; margin: 2px 0 4px; font-size: 10.5pt; }
.contato { color: #56616b; font-size: 9pt; margin: 0 0 10px; padding-bottom: 8px; border-bottom: 1.5px solid #0f766e; }
a { color: inherit; text-decoration: none; white-space: nowrap; }
h2 { font-size: 10.5pt; text-transform: uppercase; letter-spacing: .08em; color: #0f766e; margin: 12px 0 5px; padding-bottom: 2px; border-bottom: 1px solid #dde3e6; break-after: avoid; }
h3 { font-size: 10.5pt; margin: 8px 0 0; break-after: avoid; }
.quando { color: #56616b; font-size: 9pt; margin: 0 0 3px; }
p { margin: 0 0 4px; }
ul { margin: 0 0 4px; padding-left: 15px; }
li { margin: 0 0 2.5px; }
li, p { break-inside: avoid; }
mark { background: #fde68a; padding: 0 2px; }
"""

def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"\[([^\]]+)\]", r"<mark>[\1]</mark>", t)
    t = re.sub(r"\b((?:www\.)?linkedin\.com/in/[\w-]+|[\w-]+\.vercel\.app)\b", r'<a href="https://\1">\1</a>', t)
    return re.sub(r"([\w.+-]+@[\w-]+\.[\w.]+)", r'<a href="mailto:\1">\1</a>', t)

def converter(md):
    out, lista = [], False
    linhas = md.splitlines()
    for i, l in enumerate(linhas):
        l = l.rstrip()
        if lista and not l.startswith("- "):
            out.append("</ul>"); lista = False
        if not l:
            continue
        if l.startswith("# "): out.append(f"<h1>{inline(l[2:])}</h1>")
        elif l.startswith("## "): out.append(f"<h2>{inline(l[3:])}</h2>")
        elif l.startswith("### "): out.append(f"<h3>{inline(l[4:])}</h3>")
        elif l.startswith("- "):
            if not lista: out.append("<ul>"); lista = True
            out.append(f"<li>{inline(l[2:])}</li>")
        elif l.startswith("**") and l.endswith("**") and i < 3: out.append(f'<p class="cargo">{inline(l[2:-2])}</p>')
        elif l.startswith("*") and l.endswith("*") and not l.startswith("**"): out.append(f'<p class="quando">{inline(l[1:-1])}</p>')
        elif i < 5 and "·" in l and "@" in l: out.append(f'<p class="contato">{inline(l)}</p>')
        else: out.append(f"<p>{inline(l)}</p>")
    if lista: out.append("</ul>")
    return "\n".join(out)

def main():
    destino = RAIZ / "assets" / "cv"; destino.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for md, (pdf, lang) in SAIDAS.items():
            texto = (RAIZ / "documentos" / md).read_text(encoding="utf-8")
            nome = re.search(r"^# (.+)$", texto, re.M).group(1).title()
            pagina = pathlib.Path(tmp) / (md + ".html")
            pagina.write_text(f'<!DOCTYPE html><html lang="{lang}"><head><meta charset="utf-8"><title>{nome}</title>'
                              f"<style>{CSS}</style></head><body>{converter(texto)}</body></html>", encoding="utf-8")
            subprocess.run([EDGE, "--headless", "--disable-gpu", "--no-pdf-header-footer",
                            f"--print-to-pdf={destino / pdf}", pagina.as_uri()], capture_output=True, timeout=90)
            print(destino / pdf, (destino / pdf).stat().st_size, "bytes")

if __name__ == "__main__":
    main()
