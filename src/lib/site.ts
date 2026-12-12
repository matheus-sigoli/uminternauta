/**
 * Configuração do site. Ajuste aqui antes de publicar.
 */
export const site = {
  nome: "uminternauta",
  /** Endereço final do site, sem barra no fim. Usado no sitemap e nas tags de compartilhamento. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://uminternauta.vercel.app",
  youtube: "https://www.youtube.com/@UIAcervista",
  /** Desenvolvedor do site (aparece na seção "Quem faz o acervo" da página inicial). */
  desenvolvedor: { nome: "Matheus Sigoli", github: "https://github.com/matheus-sigoli", usuario: "matheus-sigoli" },
  /**
   * E-mail para pedidos de remoção ou crédito de material.
   * Enquanto estiver vazio, o site indica o canal do YouTube como contato.
   */
  emailContato: "",
  /** Data da última revisão da política de privacidade (AAAA-MM-DD). */
  privacidadeAtualizada: "2026-12-11",
} as const;
