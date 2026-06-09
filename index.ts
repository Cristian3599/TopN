function topFrecuencias(palabras: string[], n: number): string[] {
    // Retorna un array vacío si n = 0 o si la lista esta vacía
    if (palabras.length === 0 || n <= 0) {
        return [];
    }

    const frecuencias = new Map<string, number>();
    for (const str of palabras) {
        frecuencias.set(str, (frecuencias.get(str) || 0) + 1);
    }

    const totalElementosUnicos = frecuencias.size;
    if (n > totalElementosUnicos) {
        throw new Error(
            `Error de Validación: El valor de n (${n}) no puede ser mayor a los elementos únicos disponibles (${totalElementosUnicos}).`
        );
    }

    // Se transforma el map a un array para poderlo ordenar
    const elementosOrdenados = Array.from(frecuencias.entries()).sort((a, b) => {
        const [strA, freqA] = a;
        const [strB, freqB] = b;

        if (freqB !== freqA) {
            // Si las frecuencias (repeticiones) son diferentes se resta freqB - freqA
            // Esto debido a que al restar el segundo elemento menos el primero dentro de la función sort() ordena los números de mayor a menor
            // De esta forma se devuelven los elementos mas repetidos
            return freqB - freqA;
        }

        // Si hay un empate en las repeticiones, compara las cadenas alfabéticamente y los ordena de la A a la Z
        return strA.localeCompare(strB);
    });

    // Corta el arreglo dedes la posición 0 hasta la n y asi solo retorna los n elementos solicitados
    return elementosOrdenados.slice(0, n).map(([str]) => str);
}

// === Ejemplo de uso ===
const palabras: string[] = ["a","b","a","c","b","a"];
const n = 2;

console.log(topFrecuencias(palabras, n));