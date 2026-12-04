
# Coffee

Página em React + TypeScript (TanStack Start, Tailwind v4).

## Rodar

```
npm install
npm run dev
```

## Build e deploy (Vercel)

```
npm run build
```

O build usa o preset `vercel` do Nitro e gera `.vercel/output`, que a Vercel publica direto. O comando de build do projeto na Vercel deve ser `npm run build`, sem diretório de saída customizado.

## Observações

- `src/routes/index.tsx`: imports diretos dos arquivos de `src/assets/`.
- Seção do cardápio: sem a transição de fundo (`menu-transition`); o `pt-44` virou `py-20`.
- Hero: o vídeo ocupa só a metade direita no desktop, com o texto à esquerda, e só carrega depois que a página termina de carregar. Pausa quando sai da tela.
- Hero: o fundo da seção usa `--hero-tone` (cor da borda do vídeo, `#C9B6A4`) e a classe `.hero-fade` (em `src/styles.css`) dissolve o vídeo nessa cor com um degradê suavizado. Se trocar o vídeo, meça de novo a cor da borda e atualize `--hero-tone`.
- Fotos: cada uma é pedida em 480, 800 e 1200 px (`fotoProps` em `src/routes/index.tsx`), então o celular não baixa a versão grande.
- Fundo das seções do bloco institucional alterna sozinho (claro, bege, claro...), sem depender de flag por bloco.
- Config: `vite.config.ts` é o único arquivo de configuração do Vite e já está com o preset `vercel`.
- Assets otimizados: `coffee_hero_cfee_mug.mp4` (1280x720, 0,4 MB) e os dois logos (400 px de largura, 29 KB cada).
=======
# Cafeteria
Site profissionalmente para cafeteria 
