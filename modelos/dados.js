// Dados partilhados pelos 3 modelos: perfumes, preços, versões (fotos em ../img/p/)
window.DP = (() => {
  const WA = '258847837462';
  const V = (...a) => a.map(([n, i]) => ({ n, i }));
  const P = [
    { id: 'nomad', n: "Nomad's Land", b: 'Perfume árabe', p: 2500, v: V(["Nomad's Land", 'nomad']), c: ['inspirados'], ins: 'Louis Vuitton Ombre Nomade', cor: '#d9a35f' },
    { id: 'proud', n: 'Proud of You', b: 'Fragrance World', p: 3000, v: V(['Tobacco', 'proud-tobacco'], ['Absolute', 'proud-absolute'], ['Amber', 'proud-amber'], ['Oud', 'proud-oud']), c: ['inspirados', 'oud'], ins: 'Armani Stronger With You', cor: '#b8423a' },
    { id: 'haya', n: 'Haya & Marshmallow Blush', b: 'Lattafa · Paris Corner', p: 3000, v: V(['Haya', 'haya'], ['Marshmallow Blush', 'marshmallow']), c: ['inspirados'], ins: 'Parfums de Marly Oriana', cor: '#e9a8b4' },
    { id: 'oud', n: 'Oud Madness', b: 'Fragrance World', p: 3500, v: V(['Oud Madness', 'oudmadness']), c: ['oud'], cor: '#c79a5a' },
    { id: 'vulcan', n: 'Vulcan', b: 'French Avenue', p: 3500, v: V(['Baie', 'vulcan-baie'], ['Feu', 'vulcan-feu'], ['Sable', 'vulcan-sable'], ['Vulcan (preto)', 'vulcan-noir']), c: [], cor: '#e85a8a' },
    { id: 'aromatix', n: 'Aromatix', b: 'French Avenue · Extrait', p: 4000, v: V(['Xandal', 'ax-xandal'], ['Forbidden Fruit', 'ax-forbidden'], ['Carnal Desire', 'ax-carnal'], ['Naughty Dates', 'ax-naughty']), c: ['inspirados'], ins: 'Tom Ford, Clive Christian e outros', cor: '#d6ad62' },
    { id: 'supremacy', n: "Supremacy Collector's", b: 'Afnan', p: 4500, v: V(['Supremacy', 'supremacy']), c: ['inspirados'], ins: 'Creed', cor: '#8e9499' },
    { id: '9pm', n: '9PM', b: 'Afnan', p: 5000, v: V(['9PM', '9pm'], ['Elixir', '9pm-elixir'], ['Rebel', '9pm-rebel'], ['Night Out', '9pm-nightout']), c: [], cor: '#3a3633' },
    { id: 'monbeau', n: 'Paris x Afrique', b: 'Monbeau · 50ml', p: 11999, v: V(["L'Intense", 'monbeau'], ['La Maison', 'monbeau'], ['Santal de Gaby', 'monbeau'], ['Le Décem', 'monbeau'], ['Mystique Afrique', 'monbeau'], ['Rêve d’Amour', 'monbeau']), sel: 1, c: ['nicho'], cor: '#c9b48a' },
    { id: 'crivelli', n: 'Maison Crivelli', b: 'Extrait de Parfum', p: 12000, v: V(['Oud Stallion', 'cr-oud'], ['Safran Secret', 'cr-safran'], ['Hibiscus Mahajád', 'cr-hibiscus']), c: ['nicho', 'oud'], cor: '#7d8a5c' },
    { id: 'identity', n: 'Identity Oud Crescent', b: 'Emir', p: 0, v: V(['Identity Oud Crescent', 'identity']), c: ['inspirados', 'oud'], ins: 'Frederic Malle The Moon', cor: '#c46a2a' },
  ];
  const DESTAQUE = ['supremacy', '9pm', 'vulcan', 'aromatix', 'haya'];
  const FILTROS = [['todos', 'Todos'], ['ate', 'Até 3.500 Mt'], ['meio', '3.500–5.000 Mt'], ['inspirados', 'Inspirados em ícones'], ['oud', 'Oud'], ['nicho', 'Nicho']];
  const PROV = ['Maputo Cidade', 'Maputo Província (Matola)', 'Gaza', 'Inhambane', 'Sofala', 'Manica', 'Tete', 'Zambézia', 'Nampula', 'Cabo Delgado', 'Niassa', 'Levantar na loja (Matola)'];
  const fmt = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const mt = v => v ? fmt(v) + ' Mt' : 'Sob consulta';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const img = i => `../../img/p/${i}.jpg`;
  const passa = (x, f, q) => {
    if (f === 'ate' && !(x.p && x.p <= 3500)) return false;
    if (f === 'meio' && !(x.p >= 3500 && x.p <= 5000)) return false;
    if (['inspirados', 'oud', 'nicho'].includes(f) && !x.c.includes(f)) return false;
    return !q || (x.n + ' ' + x.b + ' ' + x.v.map(v => v.n).join(' ') + ' ' + (x.ins || '')).toLowerCase().includes(q);
  };
  const wa = (x, vi, prov, nome) => {
    const v = x.v[vi || 0], vt = x.v.length > 1 ? ' (' + v.n + ')' : '';
    const msg = `Olá Dubaiperfum258! Quero encomendar:\n• ${x.n}${vt} – ${x.b}\n• Preço: ${x.p ? fmt(x.p) + ' Mt' : 'preço sob consulta'}` + (prov ? `\n• Entrega: ${prov}` : '') + (nome ? `\n• Nome: ${nome}` : '') + `\n\nVi no catálogo digital.`;
    return `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  };
  return { P, DESTAQUE, FILTROS, PROV, fmt, mt, esc, img, passa, wa, WA, TEL: '875866813', MORADA: 'Avenida Samora Machel, Matola D (N4)', IG: 'dubaiperfum258' };
})();
