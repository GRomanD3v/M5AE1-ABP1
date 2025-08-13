# M5AE1 - ABP1 - Orientación a Objetos en JavaScript
### Nombre: Gonzalo Román Reyes
### Ruta del repositorio: https://github.com/GRomanD3v/M5AE1-ABP1.git

--- 

### Aprendizaje Esperado: 
- Utilizar los conceptos fundamentales de la programación orientada a objetos acorde al lenguaje Javascript para resolver un problema simple.

----

## Documentación:

### 1. Funciones Constructoras (Clases en ES5):

- Propósito: Sirven como "planos" para crear múltiples objetos con la misma estructura. Se invocan con new.

- Convención: El nombre siempre inicia con una letra mayúscula (ej. Paciente, Consultorio).

- Atributos Privados: Se definen con let dentro de la función y se les pone un prefijo _ (ej. _nombre) para indicar que son "privados" por convención.

- Getters/Setters: Son funciones públicas (this.getNombre) que permiten un acceso y modificación controlados a los atributos privados, garantizando la integridad de los datos.

### 2. prototype (Herencia en ES5):

- Propósito: Permite añadir métodos a una "clase" sin duplicar la función en cada una de las instancias creadas. Todos los objetos creados a partir de esa función constructora heredarán y compartirán ese método.

- Sintaxis: NombreDeClase.prototype.nombreMetodo = function() { ... }.

- Ejemplo: Paciente.prototype.toString se define una sola vez, pero es accesible desde paciente1.toString(), paciente2.toString(), etc., sin consumir memoria extra.

### 3. instanceof (Verificación de Tipo):

- Propósito: Es un operador que verifica si un objeto es una instancia de una clase o función constructora específica.

- Sintaxis: objeto instanceof NombreDeClase.

- Ejemplo: En agregarPaciente, if (paciente instanceof Paciente) asegura que solo se agreguen objetos del tipo correcto al arreglo.

### 4. Métodos de Arreglos (Arrays):

#### forEach():

- Propósito: Recorre cada elemento de un arreglo para ejecutar una función.

- Sintaxis: arreglo.forEach(elemento => { ... }). Es ideal para iterar y mostrar todos los elementos.

#### find():

- Propósito: Busca el primer elemento en un arreglo que cumpla con una condición y lo devuelve. Si no lo encuentra, retorna undefined.

- Sintaxis: arreglo.find(elemento => elemento.propiedad === valor). Es perfecto para buscar un paciente por un nombre específico.