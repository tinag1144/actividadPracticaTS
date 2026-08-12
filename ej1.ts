// La Abstracción se trata de saber "recortar" la realidad. En un sistema de ventas, no importa si el embalaje del teclado es de cartón reciclado o si es azul brillante, lo que import es cuánto sale y si hay stock para entregarlo.

//class define el plano o el molde, es como las instrucciones de como fabricar el producto 
class Producto {
    //defino que datos son esenciales 
    public nombre: string;
    public precio: number;
    public categoria: string;
    public stock: number;

     //el constructor es una función especial que se ejecuta UNA sola vez cuando se crea el objeto con 'new'
    //sirve para pedir los datos obligatorios que necesita el molde para empezar a existir
    constructor(nombre: string, precio: number, categoria: string, stock: number) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
        this.stock = stock;

        // 'this' significa "este objeto actual", como el molde se escribe antes de que el producto real exista, 
        // 'this.nombre' le dice a TypeScript: "Buscá la variable de ESTE objeto que se está creando y guardale 
        // el valor del parámetro 'nombre' (el que está a la derecha del igual)".
    }

     // Un método es una función declarada dentro de una clase que define lo que el objeto sabe hacer.

    //este método lo que hace es centralizar como se muestra la informacion del producto 
    public describir(): string { //public: que es de libre acceso, cualquier código puede modificarlo desde fuera de la clase 
        return `${this.nombre} (${this.categoria}): $${this.precio} — ${this.stock} unidades`; //acá utilizo this para leer los datos internos de esta instancia en particular 
    }

    public hayStock(cantidad: number): boolean {
        return this.stock >= cantidad;
    }

    public venderUnidades(cantidad: number): void {
        if (this.hayStock(cantidad)) {
            this.stock -= cantidad;
        } else {
            
            throw new Error(`No hay stock suficiente de ${this.nombre}.`);
        }
    }

    public aplicarDescuento(porcentaje: number): number {
        const descuento = (this.precio * porcentaje) / 100;
        return this.precio - descuento;
    }
}

try {
    console.log("--- Probando Ejercicio 1 ---");
    const prod1 = new Producto("Teclado", 10000, "electrónica", 5);
    console.log(prod1.describir()); // Estado inicial

    console.log("¿Hay stock para llevar 3?:", prod1.hayStock(3)); // Debería dar true
    prod1.venderUnidades(3); 
    console.log("Luego de la venta:", prod1.describir()); // Ahora quedan 2 unidades

    // Probamos el descuento simulado
    const precioConDescuento = prod1.aplicarDescuento(10);
    console.log(`Precio con 10% OFF: $${precioConDescuento}`); // 9000
    console.log(`Precio en etiqueta real: $${prod1.precio}`); // Sigue en 10000

    // Forzamos el error para ver si la protección funciona
    console.log("\nIntentando vender 5 unidades más (solo quedan 2)...");
    prod1.venderUnidades(5); 
} catch (error: any) {
    // Como tiramos un Error, el código salta directo acá y frena el colapso
    console.log("Capturamos el problema con éxito:", error.message);
}
