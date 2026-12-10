# IMPÉRIO DIGITAL — página de vendas
## Executar
npm install && npm run dev   (build: npm run build)
## Imagens
A capa já está em public/cover.png. Copia a foto real do autor para public/author.jpg.
## Preço e checkout (importante)
Edita src/config.ts. O checkout 2617018 tem de cobrar 249 MZN. Cria na EscalePay uma 2.ª oferta de 547 MZN e cola o link em normalCheckoutUrl.
## GitHub + Vercel
git init && git add . && git commit -m "primeira versão"
Cria um repositório vazio no GitHub, depois: git remote add origin <URL> && git branch -M main && git push -u origin main
Em vercel.com: Add New > Project > importa o repositório (Vite é detectado) > Deploy. Domínio: Settings > Domains.
