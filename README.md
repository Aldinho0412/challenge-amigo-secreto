# Amigo Secreto 🎁

![Cover](assets/cover.png)

<p align="left">
  <img alt="Status" src="https://img.shields.io/badge/STATUS-FINALIZADO-brightgreen">
  <img alt="Made with" src="https://img.shields.io/badge/Made%20with-HTML%20%7C%20CSS%20%7C%20JavaScript-blue">
  <img alt="License" src="https://img.shields.io/badge/License-MIT-black">
</p>

Aplicación web para **agregar nombres de amigos** y **sortear al azar** un “amigo secreto”. Ideal para practicar DOM, arrays y eventos en JavaScript.

---

## Capturas

> Sustituye las imágenes en `assets/` con tus capturas si es necesario.

![Vista principal](assets/captura.png)

---

## Características

- ✍️ **Ingreso de nombres** con validación (evita cadenas vacías).
- 🚫 **Evita duplicados** (insensible a mayúsculas/minúsculas).
- ➕ **Lista dinámica** (render en `<ul>` con DOM API).
- 🎲 **Sorteo aleatorio** con `Math.random()` + `Math.floor()`.
- ⌨️ **Atajo de teclado**: Enter para agregar.
- ♿ **Accesibilidad**: soporte `aria-live` para anunciar el resultado.

---

## Tecnologías

- HTML5
- CSS3
- JavaScript (vanilla)

---

## Estructura del proyecto

```
.
├─ assets/
│  ├─ cover.png
│  └─ captura.png
├─ index.html
├─ style.css
└─ app.js
```

---

## Cómo ejecutar

**Opción 1 — Doble clic**  
Abre `index.html` en tu navegador.

**Opción 2 — Live Server (VS Code)**  
Instala la extensión **Live Server**, clic derecho en `index.html` → **Open with Live Server**.

---

## Uso

1. Escribe un nombre en el campo de texto.
2. Presiona **“Añadir”** (o Enter).
3. Repite para varios amigos.
4. Presiona **“Sortear amigo”** para mostrar el resultado.

---

## Detalles técnicos

- **Estado en memoria**: array `listaAmigos`.
- **Render de la lista**: `actualizarLista()` limpia con `ul.innerHTML = ''` y reconstruye los `<li>` usando `document.createElement` + `textContent`.
- **Validaciones**: `trim()` para entradas vacías y verificación de duplicados por `toLowerCase()`.
- **Sorteo**:
  ```js
  const indice = Math.floor(Math.random() * listaAmigos.length);
  const sorteado = listaAmigos[indice];
  ```
  Se muestra el resultado en `#resultado` (con `aria-live="polite"` si se desea).

---

## Compatibilidad

- Desktop: Chrome 126+ (probado)

---

## Roadmap (mejoras futuras)

- 🗑️ Botón **“Limpiar lista / Reiniciar sorteo”**.
- 🔒 **Sorteo sin repetición** (eliminar o marcar sorteados).
- 💾 Persistencia en **localStorage**.

---

## Contribuciones

Sugerencias y PRs son bienvenidos:
1. Haz un fork del repo.  
2. Crea una rama: `git checkout -b feature/mi-mejora`.  
3. Commit: `git commit -m "feat: mi mejora"`.  
4. Push: `git push origin feature/mi-mejora`.  
5. Abre un Pull Request.

---

## Autor

**Aldo Álvarez**  
GitHub: [@Aldinho0412](https://github.com/Aldinho0412)  
LinkedIn: [www.linkedin.com/in/aldoalvarezchavez](https://www.linkedin.com/in/aldoalvarezchavez)  
Email: a.alvarez0312@gmail.com

---

## Licencia

Este proyecto está bajo la licencia **MIT**. Siéntete libre de usarlo y adaptarlo.
