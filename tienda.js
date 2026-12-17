/* ===== Datos para editar ===== */

// Número de WhatsApp del vivero, con código de país y sin "+" ni espacios (ej. 5491112345678).
// Mientras esté vacío, los botones de WhatsApp avisan que falta cargarlo.
const WHATSAPP = '5492227573083';

// Fotos ilustrativas de Unsplash (uso libre). Para usar fotos propias: poner la ruta, ej. 'img/rosal.jpg'.
const u = id => `https://images.unsplash.com/photo-${id}?w=600&h=600&fit=crop&auto=format&q=70`;

// PRECIOS DE REFERENCIA: reemplazar por los reales del vivero.
const PRODUCTOS = [
  // Plantas
  { id: 'suculenta', cat: 'Suculentas y cactus', nombre: 'Suculenta', desc: 'Variedades surtidas en maceta n.º 8.', precio: 3500, foto: u('1520302630591-fd1c66edc19d') },
  { id: 'cactus', cat: 'Suculentas y cactus', nombre: 'Cactus', desc: 'Especies surtidas en maceta n.º 10.', precio: 4500, foto: u('1459411552884-841db9b3cc2a') },
  { id: 'trio-suculentas', cat: 'Suculentas y cactus', nombre: 'Trío de suculentas', desc: 'Tres suculentas para armar tu rincón verde.', precio: 9500, foto: u('1531668897726-0338038642f2') },
  { id: 'jazmin', cat: 'Flores y rosales', nombre: 'Jazmín', desc: 'Perfume de verano, ideal para canteros y macetones.', precio: 12000, foto: u('1612380635121-411eda9ecbb9') },
  { id: 'rosal', cat: 'Flores y rosales', nombre: 'Rosal', desc: 'Rosal arbustivo en maceta, varios colores.', precio: 14000, foto: u('1586082207282-3dcb61d25ebd') },
  { id: 'rosal-trepador', cat: 'Flores y rosales', nombre: 'Rosal trepador', desc: 'Para cubrir pérgolas, rejas y paredes.', precio: 16000, foto: u('1530906622963-8a60586a49c7') },
  { id: 'petunias', cat: 'Flores y rosales', nombre: 'Plantines de petunia', desc: 'Bandeja de 6 plantines, colores surtidos.', precio: 6000, foto: u('1558502187-68acb21ae9b4') },
  { id: 'lavanda', cat: 'Flores y rosales', nombre: 'Lavanda', desc: 'Aromática, resistente y llena de abejas.', precio: 7500, foto: u('1528756514091-dee5ecaa3278') },
  { id: 'orquidea', cat: 'Plantas de interior', nombre: 'Orquídea', desc: 'Phalaenopsis en flor, maceta transparente.', precio: 22000, foto: u('1605996370592-b6f7a81e382e') },
  { id: 'monstera', cat: 'Plantas de interior', nombre: 'Monstera', desc: 'Costilla de Adán, hojas grandes y caladas.', precio: 18000, foto: u('1525498128493-380d1990a112') },
  { id: 'potus', cat: 'Plantas de interior', nombre: 'Potus', desc: 'Colgante, fácil y agradecido.', precio: 6500, foto: u('1596724878582-76f1a8fdc24f') },
  { id: 'helecho', cat: 'Plantas de interior', nombre: 'Helecho', desc: 'Para rincones con luz suave y humedad.', precio: 8500, foto: u('1599148401005-fe6d7497cb5e') },
  { id: 'aromaticas', cat: 'Aromáticas y frutales', nombre: 'Aromáticas', desc: 'Albahaca, romero, menta, tomillo y más.', precio: 3500, foto: u('1533792344354-ed5e8fc12494') },
  { id: 'limonero', cat: 'Aromáticas y frutales', nombre: 'Limonero en maceta', desc: 'Planta frutal lista para tu patio.', precio: 28000, foto: u('1605185189315-fc269c231e41') },

  // Herramientas
  { id: 'pala', cat: 'Herramientas', nombre: 'Pala de mano', desc: 'Para trasplantes y canteros.', precio: 7000, foto: u('1598851418241-f52c34b6e4c3') },
  { id: 'tijera', cat: 'Herramientas', nombre: 'Tijera de podar', desc: 'Corte limpio para rosales y arbustos.', precio: 15000, foto: u('1680124744736-859f16257ef0') },
  { id: 'regadera', cat: 'Herramientas', nombre: 'Regadera', desc: 'Capacidad 5 litros, con flor de riego.', precio: 9000, foto: u('1515150144380-bca9f1650ed9') },
  { id: 'guantes', cat: 'Herramientas', nombre: 'Guantes de jardín', desc: 'Resistentes, con palma reforzada.', precio: 5000, foto: u('1622383563227-04401ab4e5ea') },
  { id: 'manguera', cat: 'Herramientas', nombre: 'Manguera 15 m', desc: 'Con acoples y pico regulable.', precio: 25000, foto: u('1715407157720-aff745f27568') },

  // Tierras, fertilizantes e insecticidas
  { id: 'tierra', cat: 'Tierras y cuidados', nombre: 'Tierra fértil', desc: 'Bolsa de 50 dm³, lista para macetas y canteros.', precio: 6500, foto: u('1642952273588-ed6fa28870ac') },
  { id: 'fertilizante', cat: 'Tierras y cuidados', nombre: 'Fertilizante granulado', desc: 'Nutrición completa para flores y verdes.', precio: 8000, foto: u('1710223221719-6251cb1b5c5b') },
  { id: 'insecticida', cat: 'Tierras y cuidados', nombre: 'Insecticida en pulverizador', desc: 'Contra pulgones, cochinillas y arañuelas.', precio: 9500, foto: u('1632243575963-3143700087ed') },

  // Macetas
  { id: 'terracota', cat: 'Macetas', nombre: 'Maceta de barro', desc: 'Terracota clásica, varios tamaños.', precio: 4500, foto: u('1468531390554-9f62f9767a87') },
  { id: 'ceramica', cat: 'Macetas', nombre: 'Maceta de cerámica', desc: 'Esmaltada, para interior.', precio: 12000, foto: u('1611527664689-d430dd2a6774') },
  { id: 'colgante', cat: 'Macetas', nombre: 'Maceta colgante', desc: 'Con cadena o macramé, para galerías.', precio: 8500, foto: u('1537039557108-4a42c334fd5e') },

  // Adornos
  { id: 'enano', cat: 'Adornos de jardín', nombre: 'Enano de jardín', desc: 'El clásico que cuida las plantas.', precio: 15000, foto: u('1587256961522-9baaa5a730da') },
  { id: 'farol', cat: 'Adornos de jardín', nombre: 'Farol decorativo', desc: 'Para velas o luces, estilo antiguo.', precio: 18000, foto: u('1640365554715-cfbb20efcf91') },
  { id: 'jaula', cat: 'Adornos de jardín', nombre: 'Jaula decorativa', desc: 'Para colgar o apoyar con plantas.', precio: 20000, foto: u('1634413102755-7f0857eba45b') },
  { id: 'bebedero', cat: 'Adornos de jardín', nombre: 'Bebedero para pájaros', desc: 'Atraé aves a tu jardín.', precio: 30000, foto: u('1692064702329-7b7080ef1541') },
  { id: 'piedras', cat: 'Adornos de jardín', nombre: 'Piedras decorativas', desc: 'Blancas o de colores, bolsa de 5 kg.', precio: 5500, foto: u('1455243629161-1f993797f78d') },
];

/* ===== Lógica ===== */

const $ = s => document.querySelector(s);
const pesos = n => '$' + n.toLocaleString('es-AR');
const porId = Object.fromEntries(PRODUCTOS.map(p => [p.id, p]));
let carrito = {};
try { carrito = JSON.parse(localStorage.getItem('vivero-carrito')) || {}; } catch { carrito = {}; }
for (const id in carrito) if (!porId[id]) delete carrito[id];

function linkWsp(texto) {
  return WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}` : null;
}
function abrirWsp(texto) {
  const url = linkWsp(texto);
  if (url) window.open(url, '_blank', 'noopener');
  else alert('Falta cargar el número de WhatsApp del vivero (en tienda.js).');
}

// Filtros por categoría
const categorias = ['Todo', ...new Set(PRODUCTOS.map(p => p.cat))];
let filtro = 'Todo';
function pintarFiltros() {
  $('.filtros').innerHTML = categorias.map(c =>
    `<button role="tab" aria-selected="${c === filtro}" data-cat="${c}">${c}</button>`).join('');
}
function pintarProductos() {
  const lista = filtro === 'Todo' ? PRODUCTOS : PRODUCTOS.filter(p => p.cat === filtro);
  $('.productos').innerHTML = lista.map(p => `
    <article class="producto">
      <img src="${p.foto}" alt="${p.nombre} (foto ilustrativa)" loading="lazy">
      <div class="cuerpo">
        <h3>${p.nombre}</h3>
        <p>${p.desc}</p>
        <div class="fila">
          <span class="precio">${pesos(p.precio)}</span>
          <button class="agregar" data-id="${p.id}">Agregar</button>
        </div>
      </div>
    </article>`).join('');
}
$('.filtros').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  filtro = b.dataset.cat; pintarFiltros(); pintarProductos();
});

// Carrito
function guardar() { localStorage.setItem('vivero-carrito', JSON.stringify(carrito)); }
function total() { return Object.entries(carrito).reduce((t, [id, c]) => t + porId[id].precio * c, 0); }
function pintarCarrito() {
  const items = Object.entries(carrito);
  const unidades = items.reduce((t, [, c]) => t + c, 0);
  const cont = $('.contador'); cont.textContent = unidades; cont.hidden = unidades === 0;
  $('.carrito-vacio').hidden = items.length > 0;
  $('.carrito-pie').hidden = items.length === 0;
  $('.carrito-lista').innerHTML = items.map(([id, c]) => {
    const p = porId[id];
    return `<li>
      <img src="${p.foto}" alt="">
      <div><div class="nombre">${p.nombre}</div><div class="sub">${pesos(p.precio)} c/u · ${pesos(p.precio * c)}</div></div>
      <div class="cantidad">
        <button data-menos="${id}" aria-label="Quitar uno">−</button><span>${c}</span>
        <button data-mas="${id}" aria-label="Agregar uno">+</button>
      </div></li>`;
  }).join('');
  $('.carrito-total strong').textContent = pesos(total());
}
function cambiar(id, d) {
  carrito[id] = (carrito[id] || 0) + d;
  if (carrito[id] <= 0) delete carrito[id];
  guardar(); pintarCarrito();
}
let temporizador;
$('.productos').addEventListener('click', e => {
  const b = e.target.closest('.agregar'); if (!b) return;
  cambiar(b.dataset.id, 1);
  const aviso = $('.aviso-agregado');
  aviso.textContent = `✓ ${porId[b.dataset.id].nombre} agregado al pedido`;
  aviso.classList.add('ver'); clearTimeout(temporizador);
  temporizador = setTimeout(() => aviso.classList.remove('ver'), 1800);
});
$('.carrito-lista').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.mas) cambiar(b.dataset.mas, 1);
  if (b.dataset.menos) cambiar(b.dataset.menos, -1);
});

function abrirCarrito(si) {
  $('.carrito').classList.toggle('abierto', si);
  $('.carrito').setAttribute('aria-hidden', !si);
  $('.velo').hidden = !si;
}
$('.carrito-btn').addEventListener('click', () => abrirCarrito(true));
$('.cerrar').addEventListener('click', () => abrirCarrito(false));
$('.velo').addEventListener('click', () => abrirCarrito(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') abrirCarrito(false); });
$('.vaciar').addEventListener('click', () => { carrito = {}; guardar(); pintarCarrito(); });

$('.enviar').addEventListener('click', () => {
  const nombre = $('.cliente').value.trim();
  const lineas = Object.entries(carrito).map(([id, c]) => `• ${c} × ${porId[id].nombre} (${pesos(porId[id].precio * c)})`);
  const texto = `Hola! ${nombre ? 'Soy ' + nombre + '. ' : ''}Quería hacer este pedido:\n${lineas.join('\n')}\nTotal estimado: ${pesos(total())}\n¿Me confirman disponibilidad y precio final?`;
  abrirWsp(texto);
});

// Botones de WhatsApp sueltos (presupuesto, contacto)
document.querySelectorAll('[data-wsp]').forEach(a => {
  const url = linkWsp(a.dataset.wsp);
  if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
  else a.addEventListener('click', e => { e.preventDefault(); abrirWsp(a.dataset.wsp); });
});

// Menú en celulares
$('.menu-btn').addEventListener('click', () => {
  const abierto = $('.menu').classList.toggle('abierto');
  $('.menu-btn').setAttribute('aria-expanded', abierto);
});
$('.menu').addEventListener('click', e => { if (e.target.tagName === 'A') $('.menu').classList.remove('abierto'); });

pintarFiltros(); pintarProductos(); pintarCarrito();
