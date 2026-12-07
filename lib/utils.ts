import { createCn } from "cn/config";

/**
 * cn con la escala tipográfica propia del sitio (app/globals.css → @theme).
 * Sin esto, `text-small` se toma por un color y al combinarlo con
 * `text-noche` se pierde el color (pasaba en el CTA del header: blanco sobre
 * mostaza, 2,26:1).
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "h1", "h2", "h3", "lead", "body", "small"] }],
    },
  },
});
