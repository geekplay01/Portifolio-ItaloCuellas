# Portfólio

Site estático (HTML, CSS e JS puros, sem build), em PT/EN e com tema claro/escuro. A hospedagem prevista é a Vercel.

- `index.html`: página inicial, com a lista de projetos.
- `projetos/<slug>/index.html`: um estudo de caso por ferramenta. Ferramenta nova = pasta nova + card no `index.html`.
- `assets/`: CSS, JS, capturas (`assets/img/`) e currículos em PDF (`assets/cv/`).
- `documentos/`: rascunhos de currículo, carta e post. Ficam fora do deploy (`.vercelignore`).

O texto bilíngue fica no próprio HTML: `<span lang="pt">…</span><span lang="en">…</span>`. O CSS mostra só o idioma escolhido.

## Rodar local

```powershell
.\servir.bat
```

Depois, abra http://localhost:8090.

## Currículo em PDF

Edite `documentos/curriculo-pt.md` e `documentos/curriculo-en.md` e gere os PDFs em `assets/cv/` (o Edge imprime sem abrir a janela):

```powershell
python documentos\gerar_cv.py
```

Qualquer trecho entre `[colchetes]` sai marcado em amarelo. É uma lacuna: preencha antes de publicar.

## Capturas do app (`demo/`)

`demo/capturar.py` abre o app numa pasta temporária, com banco e servidor sintéticos (`tests/seed_db.py` e `tests/fake_server.py` do app). Troca nomes, marcas e códigos por fictícios e grava as telas em `assets/img/` como WebP. Uma captura em que o filtro de sigilo acha um termo proibido não vai para `assets/img/`. Rode com o Python do app:

```powershell
& "<pasta do app>\.venv\Scripts\python.exe" demo\capturar.py --so=dashboard,validacao
```

`demo/` fica fora do deploy. Mesmo com o filtro, olhe cada imagem antes de publicar: texto dentro de gráficos (canvas) não é conferido.

## Regra de sigilo

Nada de marca, logo, cores, clientes, fornecedores, pessoas, códigos ou valores reais da empresa. As capturas saem só de banco sintético.
