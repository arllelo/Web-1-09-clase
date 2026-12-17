

Que es un manipulacion del dom?
es el proceso de usar JavaScript para leer, agregar, modificar o eliminar elementos de una página web en tiempo real, sin tener que recargarla

Que metodos se usan para capturar los datos de DOM?
• Seleccionar el elemento: Usa document.querySelector() (para el primero que coincida) o document.querySelectorAll() (para todos). Si buscas por ID único, document.getElementById() es el más rápido.
• Extraer el dato: Una vez seleccionado, usa .textContent para leer texto, .value para campos de formulario, .getAttribute() para atributos HTML y .dataset para atributos data-*.

Como insertar datos en el DOM?
• Modificar lo existente: Usa .textContent para insertar texto plano seguro, .innerHTML para inyectar código HTML, .value para rellenar formularios o .setAttribute() / .dataset para atributos.
• Crear e insertar nodos nuevos: Usa document.createElement() junto con .append() (al final) o .prepend() (al inicio), o bien .insertAdjacentHTML() para añadir HTML en una posición exacta sin borrar lo anterior.


