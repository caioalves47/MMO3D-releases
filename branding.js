// Gerado por tools/content a partir de content/branding.json. Não editar: rode tools/dev/content.ps1.
window.MMO3D_BRAND = {
  "gameName": "Ermarca",
  "tagline": "Explore a fronteira selvagem com seus amigos, estação após estação.",
  "gold": "moedas de ouro",
  "premium": "brasas"
};
document.querySelectorAll('[data-brand]').forEach(el => { el.textContent = window.MMO3D_BRAND[el.dataset.brand] ?? el.textContent; });
document.title = document.title.replace('{game}', window.MMO3D_BRAND.gameName);
