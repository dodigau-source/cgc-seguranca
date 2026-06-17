# CGC Segurança e Serviços — Site institucional

Site de captação de clientes (landing page) para a **CGC Segurança e Serviços**,
de São José dos Campos/SP. Foco em **gerar leads pelo WhatsApp** e passar
credibilidade (nota 5,0 no Google, avaliações reais, serviços e contato).

Construído com **Next.js 14 + TypeScript + Tailwind CSS + Framer Motion**, no
padrão **shadcn** (componentes em `components/ui`). A página é gerada de forma
**estática**, então carrega rápido e é ótima para SEO local.

---

## Como rodar na sua máquina

Pré-requisito: [Node.js](https://nodejs.org) 18+ instalado.

```bash
npm install      # instala as dependências (só na primeira vez)
npm run dev      # ambiente de desenvolvimento → http://localhost:3000
```

Para gerar a versão final e testá-la:

```bash
npm run build    # gera o site otimizado
npm start        # serve a versão de produção → http://localhost:3000
```

## Como publicar (deploy)

A forma mais simples e gratuita é a **Vercel**:

1. Crie uma conta em [vercel.com](https://vercel.com).
2. Suba esta pasta (`cgc-seguranca`) para um repositório no GitHub.
3. Em "New Project", aponte para o repositório → a Vercel detecta Next.js e publica.
4. Depois é só apontar seu domínio (ex.: `cgcseguranca.com.br`) nas configurações.

---

## Onde editar as informações (sem mexer no código difícil)

Quase tudo do negócio fica em **um único arquivo**:

### `lib/site.ts` — dados da empresa
- **Telefone / WhatsApp** → campos `phoneDisplay`, `whatsapp` e `phoneTel`.
  > ⚠️ O número do WhatsApp (`whatsapp`) usa o formato internacional só com
  > números: `55` (Brasil) + `12` (DDD) + número. Hoje está `5512997814218`.
- **Endereço, horário, nota e nº de avaliações** → campos `address`, `hours`,
  `rating`, `reviewCount`.
- **Endereço do site** (`url`) → troque pelo domínio real após o deploy
  (melhora o SEO e os links de compartilhamento).

### `components/sections/reviews.tsx` — avaliações
As 3 avaliações reais do Google estão aqui. Para adicionar/editar, copie um
bloco do array `reviews`.

### `components/sections/services.tsx` — serviços
Lista dos 8 serviços (ícone, título, descrição e a mensagem que vai pré-preenchida
no WhatsApp ao clicar). Edite o array `services`.

### `lib/images.ts` — imagens
Hoje usa fotos profissionais do Unsplash. **Para usar fotos reais da CGC:**
1. Coloque suas fotos na pasta `public/` (ex.: `public/obra-1.jpg`).
2. Em `lib/images.ts`, troque a URL pela sua, ex.: `heroMedia: '/obra-1.jpg'`.

Usar fotos reais dos seus serviços aumenta bastante a confiança e a conversão.

---

## WhatsApp (captação de leads)

O WhatsApp está em vários pontos para o cliente nunca ficar longe de um botão:
- Botão **flutuante** verde (sempre visível ao rolar a página);
- Botão **"Orçamento grátis"** no topo (cabeçalho);
- Botões em cada **serviço** (com mensagem específica daquele serviço);
- Seções de **chamada para ação** e de **contato**;
- Botão no **rodapé**.

Todos abrem a conversa já com uma mensagem escrita, facilitando o contato.

---

## Estrutura

```
app/
  layout.tsx        # SEO, fontes, dados estruturados (Google), cabeçalho e rodapé
  page.tsx          # ordem das seções da página
  globals.css       # estilos base e cores da marca
  icon.svg          # favicon (ícone da aba do navegador)
components/
  ui/
    scroll-expansion-hero.tsx   # o hero que expande ao rolar (componente base)
  sections/         # cabeçalho, serviços, diferenciais, avaliações, contato, rodapé...
  whatsapp-button.tsx, floating-whatsapp.tsx, map-embed.tsx, logo.tsx ...
lib/
  site.ts           # << dados da empresa (edite aqui)
  images.ts         # << imagens
  utils.ts
```

> O hero "expande ao rolar" tem a sensibilidade configurada em
> `components/ui/scroll-expansion-hero.tsx` (constantes `0.0009` no desktop e
> `0.008/0.005` no mobile), caso queira deixar mais rápido ou mais lento.
