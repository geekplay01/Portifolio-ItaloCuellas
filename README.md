# Portfólio

Site estático (HTML, CSS e JS puros, sem build), em PT/EN e com tema claro/escuro. A hospedagem prevista é a Vercel.

- `index.html`: página inicial (gravações do sistema, lista de sistemas, sobre, cartão de contato).
- `projetos/<slug>/index.html`: uma página por sistema ou projeto. Sistema novo = uma entrada em `assets/projetos.js` + a pasta `projetos/<slug>/`.
- `assets/`: `estilo.css`, `app.js`, gravações em loop (`assets/anim/`, cada uma com um `-poster.webp`), capturas paradas (`assets/img/`) e currículos em PDF (`assets/cv/`).
- `projetos/apresentacao-planejamento/apresentacao.html`: cópia sem identificação da apresentação de Supply Chain (sem nome, logo, fotos nem cores da empresa). O original fica fora do repositório.
- `documentos/`: rascunhos de currículo, carta e post. Ficam fora do deploy (`.vercelignore`).

O texto bilíngue fica no próprio HTML: `<span lang="pt">…</span><span lang="en">…</span>`. O CSS mostra só o idioma escolhido.

## Rodar local

```powershell
.\servir.bat
```

Ele abre o navegador em http://localhost:8090/index.html. Os links apontam para o `index.html` de cada pasta, então o site também abre com dois cliques no `index.html`, sem servidor (as gravações e o PDF funcionam igual).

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

As gravações "ao vivo" (cursor, cliques e transições reais do app, salvas como WebP animado em `assets/anim/`) saem de `--gravar=mapa,validacao,eco,dashboard,navegacao,tema`; os roteiros ficam em `CENAS`. A gravação é contínua (screencast do Edge, até 30 quadros por segundo; o WebSocket e o Edge sem janela ficam em `demo/cdp.py`). O filtro de sigilo roda a cada passo. Na tela, o app aparece como «Central de Produto» e os itens como «PEÇA»: a troca está na lista `R` do script injetado. `--recon=/tela` lista os botões de uma tela para escrever um roteiro novo.

`demo/` fica fora do deploy. Mesmo com o filtro, olhe cada imagem antes de publicar: texto dentro de gráficos (canvas) não é conferido.

## Publicação (Vercel)

O site está em https://portfolio-italocuellas.vercel.app (projeto `portfolio-italocuellas`, time "Italo"). A Vercel não está ligada ao Git: o deploy contém só um `vercel.json` que serve os arquivos do repositório público pelo jsDelivr, fixados num commit (`cdn.jsdelivr.net/gh/geekplay01/Portifolio-ItaloCuellas@<commit>/...`). Ele também força `text/html` nas duas páginas, porque o jsDelivr entrega HTML como texto puro.

Para publicar uma mudança: commit e push no `main`, depois um novo deploy com o `vercel.json` apontando para o commit novo. Página nova precisa de uma regra nova em `rewrites` e em `headers`. Se a Vercel for ligada ao repositório (Add New › Project › importar o repositório no painel), ela serve os arquivos direto, publica a cada push e esse `vercel.json` deixa de ser necessário. Isso também resolve redes que bloqueiam o jsDelivr (o site aparece só com texto, sem imagens).

## Regra de sigilo

Nada de marca, logo, cores, clientes, fornecedores, pessoas, códigos ou valores reais da empresa. As capturas saem só de banco sintético.
