/* Leve Sonho: cores de tecido sem amostra viram quadradinho (chat Jobs, 12/12/2026, pedido da Karol: "ou um ou outro").
   A Nuvemshop so pinta as cores que ela conhece; as outras aparecem escritas. Aqui damos o tom a elas.
   Cor nova sem amostra: acrescentar no mapa abaixo (nome exatamente como na variacao, minusculo). */
(function () {
  var MAPA = {
    'azul serenity': '#92a8d1', 'azul tiffany': '#81d8d0', 'azul petróleo': '#1f5f6b', 'amarelo canário': '#ffe135',
    'amarelo manteiga': '#f3e3a0', 'verde tiffany': '#0abab5', 'verde esmeralda': '#00875a', 'verde petróleo': '#1b4f4a',
    'rosa gold': '#e6b7a9', 'rosa chiclete': '#f07aa8', 'laranja neon': '#ff5f1f', 'pérola': '#f2ede4', 'rose': '#e8b4b8',
    'fúcsia': '#d1127a', 'terracota': '#c0603f', 'vinho': '#6d1a2c', 'verde água': '#7fdcc5', 'verde limão': '#9acd32',
    'off white': '#f5f1e8', 'nude': '#e3c4a8', 'bege': '#d8c3a5', 'caramelo': '#b5713b', 'mostarda': '#d4a017'
  };
  function pintar() {
    [].forEach.call(document.querySelectorAll('.js-color-variants-container a.js-variant-button:not(.btn-variant-color)'), function (a) {
      var nome = (a.getAttribute('data-option') || '').trim(), cor = MAPA[nome.toLowerCase()], s = a.querySelector('.btn-variant-content');
      if (!cor || !s) return;
      a.classList.add('btn-variant-color'); s.textContent = ''; s.setAttribute('style', 'background: ' + cor + '; border: 1px solid #eee');
    });
  }
  function iniciar() { pintar(); new MutationObserver(pintar).observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
