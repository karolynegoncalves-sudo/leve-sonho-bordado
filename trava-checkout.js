/* Leve Sonho: trava do bordado do app no checkout (chat Jobs, 12/12/2026). Fonte: bordado-app/site/trava_checkout.html */
(function () {
  if (location.pathname.indexOf('/checkout/') !== 0 || /success|confirm/.test(location.pathname)) return;
  var m = document.cookie.match(/(?:^|; )lsb_token=([^;]*)/), t = m ? decodeURIComponent(m[1]) : ''; if (!t) return;
  var g; try { g = JSON.parse(localStorage.getItem('lsb_pecas') || '{}'); } catch (e) { return; }
  if (!g || g.token !== t || !g.pecas || !g.pecas.length) return;
  var OP = { peito: 'Brasão no peito', costas: 'Brasão nas costas', data: 'Data no punho', kit: 'Kit 3 bordados (punho + peito + costas)' };
  function log(o) { try { var l = JSON.parse(localStorage.getItem('lsb_log') || '[]'); o.t = new Date().toISOString(); l.push(o); localStorage.setItem('lsb_log', JSON.stringify(l.slice(-40))); } catch (e) {} }
  var n = 0;
  function conferir() {
    // texto da pagina sem scripts (o proprio codigo tem as palavras procuradas); inclui itens escondidos no celular
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: function (nd) { var p = nd.parentNode && nd.parentNode.nodeName; return p === 'SCRIPT' || p === 'STYLE' || p === 'NOSCRIPT' ? 2 : 1; } }), partes = [], nd;
    while ((nd = w.nextNode())) partes.push(nd.nodeValue);
    var txt = partes.join(' ').replace(/\s+/g, ' ');
    if (txt.indexOf('×') < 0 && txt.indexOf(' x ') < 0) { if (++n < 20) setTimeout(conferir, 700); return; }   // itens ainda carregando
    var tem = {}, re = /Bordados Adicionais \(([^)]+?(?:\([^)]*\))?[^)]*)\)\s*[×x]\s*(\d+)/g, x;
    while ((x = re.exec(txt))) tem[x[1].trim()] = (tem[x[1].trim()] || 0) + Number(x[2]);
    var quer = {};
    g.pecas.forEach(function (p) {
      if (!p.ad || !p.nomeCompleto || txt.indexOf(p.nomeCompleto) < 0) return;   // robe saiu do carrinho: nao exige
      var a = p.ad, q = p.qtd || 1;
      (a.peito && a.costas && a.data ? [OP.kit] : ['peito', 'costas', 'data'].filter(function (k) { return a[k]; }).map(function (k) { return OP[k]; }))
        .forEach(function (op) { quer[op] = (quer[op] || 0) + q; });
    });
    var faltam = Object.keys(quer).filter(function (op) { return (tem[op] || 0) < quer[op]; });
    log({ passo: 'checkout conferido', tem: tem, quer: quer, faltam: faltam });
    if (!faltam.length) return;
    var aviso = document.createElement('div');
    aviso.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(255,255,255,.96);display:flex;align-items:center;justify-content:center;font:600 17px/1.4 Arial,sans-serif;color:#b5476b;text-align:center;padding:24px';
    aviso.textContent = 'O bordado personalizado do seu robe precisa do item "Bordados Adicionais". Estamos recolocando no seu carrinho...';
    document.body.appendChild(aviso);
    faltam.reduce(function (pr, op) {
      return pr.then(function () {
        var b = new URLSearchParams(); b.append('add_to_cart', '180927544'); b.append('variation[0]', op); b.append('quantity', quer[op] - (tem[op] || 0)); b.append('add_to_cart_enhanced', '1');
        return fetch('/comprar/', { method: 'POST', body: b, headers: { 'X-Requested-With': 'XMLHttpRequest' } }).then(function (r) { return r.json(); })
          .then(function (r) { log({ passo: 'checkout recolocou', op: op, ok: !!r.success }); });
      });
    }, Promise.resolve()).then(function () { location.href = '/comprar/'; }, function () { location.href = '/comprar/'; });
  }
  conferir();
})();
