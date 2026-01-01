function translatePage(lang) {
  // Traduire le texte des éléments
  document.querySelectorAll("[data-en]").forEach(el => {
    if(lang === "en") {
      el.textContent = el.getAttribute("data-en");
    } else {
      el.textContent = el.getAttribute("data-fr");
    }
  });

  // Traduire les placeholders
  document.querySelectorAll("input[data-placeholder-en]").forEach(el => {
    if(lang === "en") {
      el.placeholder = el.getAttribute("data-placeholder-en");
    } else {
      el.placeholder = el.getAttribute("data-placeholder-fr");
    }
  });

  // Traduire les options de select
  document.querySelectorAll("select").forEach(sel => {
    sel.querySelectorAll("option").forEach(opt => {
      if(opt.getAttribute("data-en")) {
        if(lang === "en") opt.textContent = opt.getAttribute("data-en");
        else opt.textContent = opt.getAttribute("data-fr");
      }
    });
  });
}
