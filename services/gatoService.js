const BACKEND_URL = "https://gatos-kuchau.onrender.com/gato";

export const registrarGato = async (datos) => {
  const formData = new FormData();

  formData.append("nombre", datos.nombre);
  formData.append("edad", datos.edad);
  formData.append("peso", datos.peso);
  formData.append("raza", datos.raza);

  formData.append("imagen", {
    uri: datos.imagen.uri,
    name: datos.imagen.fileName || "gato.jpg",
    type: datos.imagen.mimeType || "image/jpeg",
  });

  const respuesta = await fetch(BACKEND_URL, {
    method: "POST",
    body: formData,
  });

  const data = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(data.mensaje || "Error al registrar el gato");
  }

  return data;
};