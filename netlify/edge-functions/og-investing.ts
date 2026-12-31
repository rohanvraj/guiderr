import type { Context } from "https://edge.netlify.com";

export default async (request: Request, context: Context) => {
  // Virality safeguard: only run this rewrite for link-preview bots
  const ua = request.headers.get("user-agent") || "";
  const isBot =
    /LinkedInBot|WhatsApp|Twitterbot|facebookexternalhit|Slackbot|TelegramBot|Discordbot/i.test(
      ua
    );
  if (!isBot) {
    return context.next();
  }

  const response = await context.next();
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) {
    return response;
  }

  let html = await response.text();

  const url = "https://www.guiderr.in/investing";
  const title = "Investing Education & Financial Writing — Guiderr Editorial";
  const description =
    "Plain-English investing articles on capital allocation, ROE, retained earnings, growth quality, and real returns. By Rohan Raj.";
  const image =
    "https://res.cloudinary.com/dhzxdbo8q/image/upload/w_1200,h_630,c_pad,b_rgb:f8f7f4,f_jpg,q_auto:eco/watermarked_img_5875853678167404832_heyjwj.jpg";

  html = html
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${url}" />`
    )
    .replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${description}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${url}" />`
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${title}" />`
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${description}" />`
    )
    .replace(
      /<meta property="og:image" content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${image}" />`
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${title}" />`
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${description}" />`
    )
    .replace(
      /<meta name="twitter:image" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${image}" />`
    )
    .replace(
      /<\/head>/i,
      `  <meta name="author" content="Rohan Raj" />\n  </head>`
    );

  return new Response(html, response);
};
