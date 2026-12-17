/* Leve Sonho: trava do bordado do app no carrinho (chat Jobs, 12/12/2026). Fonte: bordado-app/site/repo/trava-loja.js
   Roda em todas as paginas da loja, mas so age quando o carrinho tem bordado do app (cookie lsb_token + pecas no navegador).
   No "Iniciar compra" (pagina do carrinho ou carrinho lateral), confere se cada robe com bordado ainda tem o
   "Bordados Adicionais" que ele exige; se faltar, recoloca e volta ao carrinho com um aviso.
   Robe que saiu do carrinho nao exige nada. Conferencia por id de variacao (link ?variant= do item). */
(function () {   // carrega tambem as amostras das cores de tecido (cores-variantes.js)
  try { var sc = document.createElement('script'); sc.src = 'https://karolynegoncalves-sudo.github.io/leve-sonho-bordado/cores-variantes.js'; sc.defer = true; (document.head || document.documentElement).appendChild(sc); } catch (e) {}
})();
(function () {   // interruptor (17/12, recesso): com {"ligado": false} em interruptor.json, esconde a caixa do bordado
  fetch('https://karolynegoncalves-sudo.github.io/leve-sonho-bordado/interruptor.json?' + Date.now(), { cache: 'no-store' })
    .then(function (r) { return r.json(); }).then(function (j) {
      if (!j || j.ligado !== false) return;
      var st = document.createElement('style'); st.textContent = '#lsb-bordado{display:none!important}';
      (document.head || document.documentElement).appendChild(st);
    }).catch(function () {});
})();
(function () {
  var m = document.cookie.match(/(?:^|; )lsb_token=([^;]*)/), t = m ? decodeURIComponent(m[1]) : '';
  var g; try { g = JSON.parse(localStorage.getItem('lsb_pecas') || '{}'); } catch (e) { g = {}; }
  var ativo = t && g && g.token === t && g.pecas && g.pecas.length;
  var VAR = { peito: '1249089845', costas: '1254569138', data: '1249089860', kit: '1659205003' };
  var OP = { peito: 'Brasão no peito', costas: 'Brasão nas costas', data: 'Data no punho', kit: 'Kit 3 bordados (punho + peito + costas)' };
  function log(o) { try { var l = JSON.parse(localStorage.getItem('lsb_log') || '[]'); o.t = new Date().toISOString(); l.push(o); localStorage.setItem('lsb_log', JSON.stringify(l.slice(-40))); } catch (e) {} }
  function aviso(txt, fixo) {
    var a = document.createElement('div');
    a.style.cssText = (fixo ? 'position:fixed;inset:0;z-index:99999;background:rgba(255,255,255,.96);display:flex;align-items:center;justify-content:center;'
      : 'margin:12px auto;max-width:1100px;border-radius:8px;background:#fbeaf0;') + 'padding:16px 20px;font:600 15px/1.4 Arial,sans-serif;color:#b5476b;text-align:center';
    a.textContent = txt;
    if (fixo) document.body.appendChild(a); else { var alvo = document.querySelector('main') || document.body; alvo.insertBefore(a, alvo.firstChild); }
  }
  if (/[?&]lsb=1/.test(location.search)) {
    var mostrar = function () { aviso('Recolocamos no carrinho o item "Bordados Adicionais" do seu bordado personalizado. Ele é a cobrança do bordado que você montou. Para não levar o bordado, remova o robe.'); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mostrar); else mostrar();
  }
  if (!ativo) return;
  function lerCarrinho() {
    return fetch('/comprar/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), c = {};
      [].forEach.call(d.querySelectorAll('.js-cart-item'), function (it) {
        var a = it.querySelector('a[href*="variant="]'), v = a && (a.getAttribute('href').match(/variant=(\d+)/) || [])[1];
        var q = it.querySelector('.js-cart-quantity-input, input[name^="quantity"]'), n = q ? parseInt(q.value, 10) || 1 : 1;
        if (v) c[v] = (c[v] || 0) + n;
      });
      return c;
    });
  }
  function faltando(c) {
    var quer = {};
    g.pecas.forEach(function (p) {
      if (!p.ad || !p.variante || !c[p.variante]) return;   // robe saiu do carrinho: nao exige
      var a = p.ad, q = p.qtd || 1;
      (a.peito && a.costas && a.data ? ['kit'] : ['peito', 'costas', 'data'].filter(function (k) { return a[k]; }))
        .forEach(function (k) { quer[k] = (quer[k] || 0) + q; });
    });
    return Object.keys(quer).filter(function (k) { return (c[VAR[k]] || 0) < quer[k]; })
      .map(function (k) { return { k: k, n: quer[k] - (c[VAR[k]] || 0) }; });
  }
  function recolocar(f) {
    return f.reduce(function (pr, x) {
      return pr.then(function () {
        var b = new URLSearchParams(); b.append('add_to_cart', '180927544'); b.append('variation[0]', OP[x.k]); b.append('quantity', x.n); b.append('add_to_cart_enhanced', '1');
        return fetch('/comprar/', { method: 'POST', body: b, credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest' } })
          .then(function (r) { return r.json(); }).then(function (r) { log({ passo: 'trava recolocou', op: OP[x.k], n: x.n, ok: !!r.success }); });
      });
    }, Promise.resolve());
  }
  var liberado = false;
  function eCheckout(el) {
    return el && el.closest && el.closest('[name="go_to_checkout"], #go-to-checkout, .js-go-to-checkout, a[href*="/checkout/"]');
  }
  function interceptar(e, el) {
    if (liberado) return;
    e.preventDefault(); e.stopImmediatePropagation();
    lerCarrinho().then(function (c) {
      var f = faltando(c); log({ passo: 'trava conferiu', faltam: f });
      if (!f.length) { liberado = true; el.click(); return; }
      aviso('O bordado personalizado do seu robe precisa do item "Bordados Adicionais". Recolocando no carrinho...', true);
      return recolocar(f).then(function () { location.href = '/comprar/?lsb=1'; });
    }).catch(function () { liberado = true; el.click(); });   // se a conferencia falhar, nao trava a venda (o Pedidos API confere depois)
  }
  document.addEventListener('click', function (e) { var el = eCheckout(e.target); if (el) interceptar(e, el); }, true);
  document.addEventListener('submit', function (e) {
    var b = e.submitter || (e.target.querySelector && e.target.querySelector('[name="go_to_checkout"]'));
    if (b && eCheckout(b) && !liberado) interceptar(e, b);
  }, true);
})();
