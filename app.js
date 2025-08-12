// --- Estado y referencias ---
let listaAmigos = [];

let inputAmigo   = document.getElementById('amigo');
let ulLista      = document.getElementById('listaAmigos');
let ulResultado  = document.getElementById('resultado');

// --- Utilidades ---
function limpiarCaja() {
  inputAmigo.value = '';
}

// Redibuja la UL con los nombres del array
function actualizarLista() {
  ulLista.innerHTML = '';

  // (opcional: fragment para un render más eficiente)
  let frag = document.createDocumentFragment();

  for (let amigo of listaAmigos) {
    let li = document.createElement('li');
    li.textContent = amigo; // textContent evita inyectar HTML
    frag.appendChild(li);
  }

  ulLista.appendChild(frag);
}

// --- Acciones ---
function agregarAmigo() {
  let nombreIngresado = inputAmigo.value.trim();

  if (!nombreIngresado) {
    alert('Por favor ingresa un nombre');
    return;
  }

  // Evitar duplicados (insensible a mayúsculas/minúsculas)
  let yaExiste = listaAmigos.some(
    n => n.toLowerCase() === nombreIngresado.toLowerCase()
  );
  if (yaExiste) {
    alert('Ese nombre ya está en la lista');
    limpiarCaja();
    return;
  }

  listaAmigos.push(nombreIngresado);
  actualizarLista();

  // Si había un resultado anterior de sorteo, lo limpiamos
  ulResultado.innerHTML = '';

  limpiarCaja();
}

// Paso siguiente del reto: sortear un amigo al azar
function sortearAmigo() {
  // 1) Validar que haya amigos
  if (listaAmigos.length === 0) {
    alert('No hay amigos para sortear');
    return;
  }

  // 2) Índice aleatorio en [0, length)
  let indice = Math.floor(Math.random() * listaAmigos.length);

  // 3) Obtener el nombre sorteado
  let sorteado = listaAmigos[indice];

  // 4) Mostrar el resultado (limpiamos y escribimos)
  ulResultado.innerHTML = '';
  let li = document.createElement('li');
  li.textContent = `🎉 ${sorteado}`;
  ulResultado.appendChild(li);
}

// (Opcional) permitir Enter para agregar
inputAmigo.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') agregarAmigo();
});