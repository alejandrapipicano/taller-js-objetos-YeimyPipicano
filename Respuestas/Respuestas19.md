1. ¿Por qué se debe copiar también el objeto interno?

Porque cada objeto anidado sigue siendo una referencia.
Si no se copia, cualquier cambio en la copia afectará al objeto original.

2. ¿Qué pasa si no lo haces?

La propiedad interna se modifica también en el objeto original,
ya que ambos apuntan al mismo objeto en memoria.
