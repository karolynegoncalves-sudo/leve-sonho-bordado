/* Leve Sonho: cores de tecido sem amostra viram quadradinho (chat Jobs, 12/12/2026, pedido da Karol: "ou um ou outro").
   A Nuvemshop so pinta as cores que ela conhece; as outras aparecem escritas. Aqui damos o tom a elas.
   Cor nova sem amostra: acrescentar no mapa abaixo (nome exatamente como na variacao, minusculo). */
(function () {
  var MAPA = {
    'azul serenity': '#92a8d1', 'azul tiffany': '#81d8d0', 'azul petróleo': '#1f5f6b', 'amarelo canário': '#f3e3a0',
    'amarelo manteiga': '#f3e3a0', 'verde tiffany': '#0abab5', 'verde esmeralda': '#00875a', 'verde petróleo': '#1b4f4a',
    'rosa gold': '#e6b7a9', 'rosa chiclete': '#f07aa8', 'laranja neon': '#ff5f1f', 'pérola': '#f2ede4', 'rose': '#e8b4b8',
    'fúcsia': '#d1127a', 'terracota': '#c0603f', 'vinho': '#6d1a2c', 'verde água': '#7fdcc5', 'verde limão': '#9acd32',
    'azul marinho': '#1f2a5c', 'azul turquesa': '#30c5d2', 'azul claro': '#9fd3f5', 'azul royal': '#4169e1', 'azul bebê': '#a9d2f0',
    'rosa claro': '#f7c6d0', 'rosa bebê': '#f6c1cf', 'rosa': '#f4a6bd', 'verde menta': '#a8e6cf', 'verde oliva': '#6b6b2a',
    'verde bandeira': '#1f9d3a', 'verde escuro': '#1d4d35', 'lilás': '#c8a2e8', 'violeta': '#7a3fb5', 'roxo': '#5b2a86', 'pink': '#e0218a',
    'salmão': '#f4907a', 'laranja': '#ff8c00', 'vermelho': '#d10000', 'marsala': '#8a2c3a', 'marrom': '#6b3e26', 'preto': '#000000',
    'branco': '#ffffff', 'prata': '#c0c0c0', 'cinza': '#9e9e9e', 'dourado': '#d4a017', 'champagne': '#efe0c4', 'amarelo': '#ffd700',
    'off white': '#f5f1e8', 'nude': '#e3c4a8', 'bege': '#d8c3a5', 'caramelo': '#b5713b', 'mostarda': '#d4a017'
  };
  // Karol 12/12: cores de tecido que sairam da loja. Escondidas aqui ate o Outros Canais apagar as variacoes.
  // Amarelo canario fica, mas com tom de amarelo manteiga (vai ser renomeado).
  var OCULTAR = ['azul petróleo', 'verde tiffany', 'azul tiffany', 'rosa gold', 'rosa chiclete', 'laranja neon', 'laranja', 'verde água'];
  function esconder() {
    [].forEach.call(document.querySelectorAll('.js-color-variants-container a.js-variant-button, .js-color-variants-container option'), function (el) {
      var nome = (el.getAttribute('data-option') || el.value || '').trim().toLowerCase();
      if (OCULTAR.indexOf(nome) >= 0 && el.style.display !== 'none') { el.style.display = 'none'; if (el.tagName === 'OPTION') el.disabled = true; }
    });
  }
  function pintar() {
    [].forEach.call(document.querySelectorAll('.js-color-variants-container a.js-variant-button:not(.btn-variant-color)'), function (a) {
      var nome = (a.getAttribute('data-option') || '').trim(), cor = MAPA[nome.toLowerCase()], s = a.querySelector('.btn-variant-content');
      if (!cor || !s) return;
      a.classList.add('btn-variant-color'); s.textContent = ''; s.setAttribute('style', 'background: ' + cor + '; border: 1px solid #eee');
    });
  }
  function iniciar() { pintar(); esconder(); new MutationObserver(function () { pintar(); esconder(); }).observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
