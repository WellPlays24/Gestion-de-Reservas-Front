
// crear funcion flecha para calcular el total de créditos:
export const calcularTotalCreditos = (cursos: { creditos: number }[]): number => {
    return cursos.reduce((total, curso) => total + curso.creditos, 0);
}

