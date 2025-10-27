document.addEventListener("DOMContentLoaded", () => {
  const inputBuscar = document.getElementById("inputBuscar");
  const btnBuscar = document.getElementById("btnBuscar");
  const contenedor = document.getElementById("contenedor");

  btnBuscar.addEventListener("click", async () => {
    const termino = inputBuscar.value.trim();
    if (!termino) {
      contenedor.innerHTML = `<p class="text-center text-danger">Por favor, escribí algo para buscar </p>`;
      return;
    }

    contenedor.innerHTML = `<p class="text-center">🔭 Buscando imágenes de <strong>${termino}</strong>...</p>`;

    try {
      const respuesta = await fetch(`https://images-api.nasa.gov/search?q=${termino}`);
      const data = await respuesta.json();
      const items = data.collection.items;

      if (!items || items.length === 0) {
        contenedor.innerHTML = `<p class="text-center text-warning">No se encontraron resultados </p>`;
        return;
      }

      // Generar el HTML de cada imagen
      contenedor.innerHTML = items
        .map((item) => {
          const info = item.data[0];
          const imagen = item.links ? item.links[0].href : "https://via.placeholder.com/400x300?text=Sin+imagen";
          const titulo = info.title || "Sin título";
          const descripcion = info.description || "Sin descripción disponible";
          const fecha = info.date_created
            ? new Date(info.date_created).toLocaleDateString()
            : "Fecha desconocida";

          return `
            <div class="card mb-4 shadow-sm">
              <img src="${imagen}" class="card-img-top" alt="${titulo}">
              <div class="card-body">
                <h5 class="card-title">${titulo}</h5>
                <p class="card-text">${descripcion.substring(0, 150)}...</p>
                <div class="d-flex justify-content-between align-items-center">
                  <small class="text-muted">${fecha}</small>
                </div>
              </div>
            </div>
          `;
        })
        .join("");
    } catch (error) {
      console.error("Error al obtener los datos:", error);
      contenedor.innerHTML = `<p class="text-center text-danger">Hubo un error al conectar con la API</p>`;
    }
  });
});
