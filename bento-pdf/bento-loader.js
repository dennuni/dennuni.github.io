export function mountBentoPdf(container, options = {}) {
  const {
    localPath = "../../bento-pdf/index.html",
    domainUrl = "https://pdf.cah-gabut.com/",
    mode = "auto" // "auto" | "local" | "domain"
  } = options;

  const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  const targetUrl =
    mode === "local" ? localPath :
    mode === "domain" ? domainUrl :
    (isLocal ? localPath : domainUrl);

  container.innerHTML = "";

  const iframe = document.createElement("iframe");
  iframe.src = targetUrl;
  iframe.title = "PDF Editor";
  iframe.loading = "lazy";
  iframe.referrerPolicy = "no-referrer";
  iframe.style.cssText = "width:100%;height:75vh;min-height:520px;border:0;display:block;";

  container.appendChild(iframe);
  return { url: targetUrl, iframe };
}