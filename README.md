# N elementos repetidos

Esta solución implementa una función la cual recibe un arreglo de strings y un número n, la cual devuelve los n elementos más repetidos y en caso de empate en frecuencia, lo ordena alfabéticamente.

## Descripción

Primero, se recorre la lista de palabras y en un diccionario (Map) se guarda la palabra y la cantidad de veces que se repite. Despues de esto se convierte el diccionario en un arreglo para ordenarlo de mayor a menor número de repeticiones, si hay un empate en el número de repeticiones se ordena alfabéticamente y finalmente, se recorta el arreglo desde la primera posición hasta la n.

## Supuestos

- Si por parámetro se recibe n = 0 o una lista vacía, se retorna una lista vacía
- Si n es mayor a la cantidad de elementos únicos, se muestra un mensaje de error indicandolo

## Ejecución

1. **Instalar dependencias**
Desde la raíz del proyecto, ejecuta:

```bash
  npm install
```

2. **Ejecutar proyecto**

```bash
  npx tsx index.ts
```