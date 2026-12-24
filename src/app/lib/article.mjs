import sanitizeHtml from "sanitize-html";

// Retain semantic content while discarding repeated editor styles and wrappers.
export function articleBody(html) {
  return sanitizeHtml(html || "", {
    allowedTags: [...sanitizeHtml.defaults.allowedTags.filter(tag => tag !== "span"), "img"],
    allowedAttributes: {
      a: ["href", "title", "rel"],
      img: ["src", "alt", "width", "height", "loading", "decoding"],
      td: ["colspan", "rowspan"], th: ["colspan", "rowspan", "scope"],
      ol: ["start", "type"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    transformTags: {
      h1: "h2",
      img: sanitizeHtml.simpleTransform("img", { loading: "lazy", decoding: "async" }),
      a(tagName, attribs) {
        if (attribs.href) {
          attribs.href = attribs.href.replace(/^https?:\/\/(?:www\.)?customercareinchennai\.com(?=\/|$)/i,
            "https://www.customercareinchennai.com");
        }
        return { tagName, attribs };
      },
      span(tagName, attribs) {
        const style = attribs.style || "";
        if (/font-weight:\s*(bold|[7-9]00)/i.test(style)) return { tagName: "strong", attribs: {} };
        if (/font-style:\s*italic/i.test(style)) return { tagName: "em", attribs: {} };
        return { tagName, attribs };
      },
      strong(tagName, attribs) {
        return { tagName: /font-weight:\s*(normal|400)/i.test(attribs.style || "") ? "span" : tagName, attribs: {} };
      },
    },
  });
}
