let carrito=[];
const seccionCategorias=document.getElementById('categorias');
const seccionProductos=document.getElementById('productos');
const galeria=document.getElementById('productos-galeria');
const carritoFlotante=document.getElementById('carrito-flotante');
const carritoDetalles=document.getElementById('carrito-detalles');
const cantidadCarrito=document.getElementById('cantidad-carrito');

// Mostrar productos por categoría
document.querySelectorAll('.btn-categoria').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const cat=btn.dataset.categoria;
    seccionCategorias.style.display='none';
    seccionProductos.style.display='block';
    galeria.querySelectorAll('.producto').forEach(prod=>{
      prod.style.display=(prod.dataset.categoria===cat)?'block':'none';
    });
  });
});

// Volver a categorías
document.getElementById('btn-volver-categorias').addEventListener('click',()=>{
  seccionProductos.style.display='none';
  seccionCategorias.style.display='block';
});

// Toggle carrito flotante
document.getElementById('btn-toggle-carrito').addEventListener('click',()=>{
  carritoDetalles.style.display= carritoDetalles.style.display==='block'?'none':'block';
});

// Agregar al carrito
galeria.querySelectorAll('.btn-agregar').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const prod=btn.parentElement;
    const nombre=prod.querySelector('h3').innerText;
    const colorInput=prod.querySelector('.color-input');
    const color=(colorInput && colorInput.value)?colorInput.value:'';
    const cantidad=parseInt(prod.querySelector('.cantidad').value);

    let precio=0;
    switch(nombre){
      case 'Pulpito': precio=10*cantidad; break;
      case 'Ballenita': precio=(cantidad>=2)? Math.floor(cantidad/2)*25+(cantidad%2)*15 : cantidad*15; break;
      case 'Capibara': precio=50*cantidad; break;
      case 'Abejita': precio=(cantidad>=3)? Math.floor(cantidad/3)*40+(cantidad%3)*15 : cantidad*15; break;
      case 'Tortuguita': precio=(color.toLowerCase()==='tortuga normal')?16*cantidad:20*cantidad; break;
    }

    carrito.push({nombre,color,cantidad,precio});
    actualizarCarrito(true);
    alert(`✅ ${nombre} agregado al carrito`);
  });
});

// Actualizar carrito
function actualizarCarrito(animar=false){
  const cont=document.getElementById('carrito-items');
  cont.innerHTML='';
  let total=0;
  carrito.forEach((item,index)=>{
    total+=item.precio;
    const div=document.createElement('div');
    div.classList.add('item-carrito');
    if(animar) div.classList.add('agregado');
    div.innerHTML=`<span>${item.cantidad} x ${item.nombre}${item.color? ' ('+item.color+')':''}</span>
                   <span>S/ ${item.precio.toFixed(2)}</span>
                   <button onclick="eliminarProducto(${index})">X</button>`;
    cont.appendChild(div);
    if(animar) setTimeout(()=>div.classList.remove('agregado'),300);
  });
  document.getElementById('total').innerText=`Total: S/ ${total.toFixed(2)}`;
  cantidadCarrito.innerText=carrito.length;
}

// Eliminar producto
function eliminarProducto(ind){
  carrito.splice(ind,1);
  actualizarCarrito();
}

// Enviar pedido WhatsApp
document.getElementById('btn-whatsapp').addEventListener('click',()=>{
  if(carrito.length===0){ alert('El carrito está vacío'); return; }
  const nombre=document.getElementById('nombre').value.trim();
  const telefono=document.getElementById('telefono').value.trim();
  const direccion=document.getElementById('direccion').value.trim();
  if(!nombre || !telefono || !direccion){ alert('Completa todos los datos'); return; }

  const miNumeroWhatsApp='51936721093';
  let mensaje=`Hola, quiero hacer un pedido:%0A`;
  mensaje+=`Nombre: ${nombre}%0ATeléfono: ${telefono}%0ADirección/Punto encuentro: ${direccion}%0A%0A`;

  carrito.forEach(item=>{
    mensaje+=`${item.cantidad} x ${item.nombre}`;
    if(item.color) mensaje+=` (${item.color})`;
    mensaje+=` - S/ ${item.precio.toFixed(2)}%0A`;
  });

  let total=carrito.reduce((acc,item)=>acc+item.precio,0);
  mensaje+=`Total: S/ ${total.toFixed(2)}`;
  const url=`https://wa.me/${miNumeroWhatsApp}?text=${mensaje}`;
  window.open(url,'_blank');
});



