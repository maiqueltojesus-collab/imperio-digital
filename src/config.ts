// Configuração central da campanha. Edita aqui preços, links e duração.
export const CONFIG = {
  product: "IMPÉRIO DIGITAL",
  author: "Maiquel Bila",
  year: 2026,
  promoPrice: 249,
  normalPrice: 547,
  currency: "MZN",
  campaignHours: 24,
  storageKey: "imperio-digital:promo:v1",
  // Checkout da promoção (tem de cobrar 249 MZN na EscalePay).
  promoCheckoutUrl: "https://checkout.escalepay.com/2617018",
  // Checkout do preço normal (tem de cobrar 547 MZN). Cria uma 2.ª oferta na EscalePay e cola o link aqui.
  // Enquanto estiver vazio, o botão fica desactivado depois de a promoção expirar (nunca cobra o preço errado).
  normalCheckoutUrl: "https://checkout.escalepay.com/2145069",
  videoId: "0je1eyiFOOM",
  images: { cover: "/cover.png", author: "/autor.png" },
} as const;
