# WebCash

Landing page da WebCash: abertura cinematográfica, sistema solar em 3D com os projetos e criador de planeta.

## Rodar

```
npm install
npm run dev
```

`npm run build` gera a versão final em `dist/`.

## Onde mexer

- `index.html`: textos, projetos, planos e contato
- `src/estilo.css`: visual
- `src/viagem.js`: abertura, câmera, rolagem, formulário (falas do alien em `falas`; planetas em `P`)
- `src/motor.js`: WebGL, compilação em segundo plano e proteção contra queda da placa
- `src/planetas.glsl.js`: planetas, letreiro, cometas
- `src/atores.glsl.js`: alien, OVNI e nave
- `src/som.js`: trilha, desligada por padrão
- `public/assets`: imagens e fontes (Anybody, Mona Sans e contorno do nome em Kumbh Sans, todas OFL)

Acrescente `#sem-webgl` ao endereço para ver a versão sem 3D.
