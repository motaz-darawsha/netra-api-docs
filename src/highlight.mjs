function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function jsonHighlight(value) {
  const text = typeof value === "string" ? value : JSON.stringify(value, null, 2);
  let out = "";
  let last = 0;
  const re = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g;
  for (const m of text.matchAll(re)) {
    out += esc(text.slice(last, m.index));
    if (m[1] && m[2]) {
      out += `<span class="tok-key">${esc(m[1])}</span><span class="tok-punc">${esc(m[2])}</span>`;
    } else if (m[1]) {
      out += `<span class="tok-str">${esc(m[1])}</span>`;
    } else if (m[3]) {
      const cls = m[3] === "null" ? "tok-null" : "tok-bool";
      out += `<span class="${cls}">${m[3]}</span>`;
    } else if (m[4]) {
      out += `<span class="tok-num">${m[4]}</span>`;
    }
    last = m.index + m[0].length;
  }
  out += esc(text.slice(last));
  return out;
}

function mapTokens(code, re, classFor) {
  let out = "";
  let last = 0;
  for (const m of code.matchAll(re)) {
    out += esc(code.slice(last, m.index));
    out += `<span class="${classFor(m)}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  out += esc(code.slice(last));
  return out;
}

const SHELL =
  /(#[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\$[A-Za-z_][A-Za-z0-9_]*)|(--?[A-Za-z][\w-]*)|(\b(?:curl|jq|export|cat)\b)/g;
const JS =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b(?:const|let|var|await|async|if|throw|new|return|import|from)\b)|(\b(?:console|process|fetch|headers|Authorization|Bearer)\b)/g;
const PY =
  /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b(?:import|from|print|timeout|headers|Authorization|Bearer)\b)/g;
const HTTP = /(GET|POST|PUT|DELETE|PATCH)|(HTTP\/1\.1|\b(?:200|400|401|404|405|413|429|500|503)\b)/g;

export function highlight(code, lang = "shell") {
  if (lang === "json") return jsonHighlight(code);
  if (lang === "http") {
    return mapTokens(code, HTTP, (m) => (m[1] ? "tok-flag" : "tok-num"));
  }
  const re = lang === "js" ? JS : lang === "py" ? PY : SHELL;
  const classes =
    lang === "js"
      ? ["tok-comment", "tok-str", "tok-key", "tok-key"]
      : lang === "py"
        ? ["tok-comment", "tok-str", "tok-key"]
        : ["tok-comment", "tok-str", "tok-num", "tok-flag", "tok-key"];
  return mapTokens(code, re, (m) => {
    for (let i = 1; i < m.length; i += 1) if (m[i]) return classes[i - 1];
    return "tok-punc";
  });
}
