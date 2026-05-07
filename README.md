# Versa Motors

Landing page profissional para uma revendedora de carros seminovos fictícia, desenvolvida como projeto de portfólio.

## Tecnologias

- **Next.js 16** — App Router, Server Components, geração estática
- **React 19**
- **TypeScript**
- **Tailwind CSS v4** — configuração via `@theme inline`, sem `tailwind.config.js`

## Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx          # Metadata SEO, fonte Inter, lang="pt-BR"
│   ├── page.tsx            # Composição das seções
│   └── globals.css         # Tokens de cor e reset global
├── components/
│   ├── Navbar.tsx          # Navbar fixa com scroll behavior e menu mobile
│   ├── Hero.tsx            # Seção hero com headline, stats e CTAs
│   ├── Catalog.tsx         # Grid de cards de veículos
│   ├── VehicleCard.tsx     # Card individual com link direto para WhatsApp
│   ├── Differentials.tsx   # Diferenciais da revenda (6 blocos)
│   ├── Testimonials.tsx    # Depoimentos de clientes com avaliação em estrelas
│   ├── Contact.tsx         # CTA WhatsApp, telefone e localização
│   └── Footer.tsx          # Rodapé com links e informações da empresa
└── data/
    └── vehicles.ts         # Dados fictícios dos veículos (tipados com TypeScript)
```

## Seções da Landing Page

| Seção | Âncora | Descrição |
|---|---|---|
| Hero | `#hero` | Headline impactante, estatísticas e dois CTAs |
| Catálogo | `#catalogo` | 6 cards de veículos com marca, modelo, ano, km e preço |
| Diferenciais | `#diferenciais` | Procedência, garantia, financiamento e mais |
| Depoimentos | `#depoimentos` | 6 depoimentos com avaliação em estrelas |
| Contato | `#contato` | WhatsApp, telefone, horário e endereço |

## Paleta de Cores

| Token | Hex | Uso |
|---|---|---|
| `brand-black` | `#0A0A0A` | Fundo principal |
| `brand-dark` | `#141414` | Fundo de cards |
| `brand-gray` | `#1E1E1E` | Seções alternadas |
| `brand-muted` | `#6B7280` | Texto secundário |
| `brand-accent` | `#E63946` | CTAs, destaques, hover |
| `brand-accent-dark` | `#B91C1C` | Estado hover dos botões |
| `brand-white` | `#F5F5F5` | Texto principal |

## Como Rodar

**Pré-requisitos:** Node.js 20+

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento
npm run dev

# Build de produção
npm run build

# Iniciar servidor de produção
npm start
```

Acesse `http://localhost:3000`.

## Personalização

Para adaptar o projeto a um cliente real, edite os seguintes arquivos:

- **`src/data/vehicles.ts`** — substitua os veículos fictícios pelo estoque real
- **`src/components/Contact.tsx`** e **`src/components/Footer.tsx`** — atualize o número de WhatsApp, endereço e horários
- **`src/app/layout.tsx`** — ajuste o título e a descrição para SEO
- **`src/app/globals.css`** — altere as cores da paleta se necessário

## Desenvolvedora

Desenvolvido por **Julia Torres** — [github.com/torresjulia](https://github.com/torresjulia)

## Decisões Técnicas

- **Server Components por padrão** — apenas a `Navbar` usa `"use client"` por precisar de estado para o scroll e o menu mobile
- **Tailwind CSS v4** — tokens de cor definidos via `@theme inline` no CSS, sem arquivo de configuração separado
- **Scroll suave** — configurado via `scroll-behavior: smooth` no CSS global
- **Links WhatsApp** — gerados dinamicamente com mensagem pré-preenchida por veículo
