// Simulamos una API que tarda 1.5 segundos en responder
export const obtenerEstudiantes = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      import('../assets/estudiantes.json')
        .then((modulo) => {
          resolve(modulo.default);
        })
        .catch(reject);
    }, 1500);
  });
};