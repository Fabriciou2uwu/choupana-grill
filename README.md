# Choupana Grill

Site do **Restaurante Choupana Grill** — steak house em Simões Filho, BA.
Carnes na brasa, frutos do mar, pratos executivos, carta de vinhos e eventos.

Site estático (HTML + CSS + JavaScript puro), sem etapa de build.

## Estrutura

```
.
├── index.html            # página única (todas as seções)
├── css/
│   └── style.css         # estilos e cores (variáveis em :root)
├── js/
│   ├── gallery-data.js   # fotos da galeria e legendas
│   └── main.js           # carta de vinhos, galeria animada, menu etc.
├── images/               # fotos do salão
├── .gitignore
└── README.md
```

## Rodar localmente

Abra o `index.html` no navegador, ou use um servidor simples:

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

## Como editar

- **Cores:** variáveis no início de `css/style.css` (`--bg`, `--acc`, `--btn`...).
- **Vinhos:** lista `W` no começo de `js/main.js`.
- **Fotos da galeria:** coloque a imagem em `images/` e adicione uma entrada em `js/gallery-data.js` (`s` = caminho, `c` = legenda, `p` = posição do recorte).
- **Telefones, horário e endereço:** em `index.html` (seção de visita e rodapé) e no bloco `application/ld+json` do `<head>`.

## Publicar no GitHub Pages

1. No repositório: **Settings → Pages**.
2. Em *Build and deployment*, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. O site fica em `https://SEU-USUARIO.github.io/choupana-grill/`.

## Contato do restaurante

R. Maria Quitéria, 229, Centro, Simões Filho - BA · Segunda a sexta, 11h30 às 15h
Instagram: [@choupanagrilloficial](https://www.instagram.com/choupanagrilloficial)
