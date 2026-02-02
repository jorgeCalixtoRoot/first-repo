'use strict'

const inventario = [
    { nombre: 'Monitor', categoria: 'Periférico', precio: 180, stock: 7 },
    { nombre: 'Teclado', categoria: 'Periférico', precio: 50, stock: 15 },
    { nombre: 'Pc', categoria: 'Sistema informático', precio: 180, stock: 7 }
]

let procesarPedido = (objeto, cantidad) => {
    inventario.find((pedido) => {
        let sum = cantidad * pedido.precio
        if (pedido.nombre !== objeto && pedido.stock <= cantidad) {
            console.log(`Lo sentimos, solo hay ${cantidad} de ${objeto}`)
        }
        if (sum >= 500) {
            let aPagar = sum * 0.90
            console.log(`El total de su pedido con el descuento es ${aPagar}`)
        } else {
            console.log(`El total de su pedido es ${sum}`)
        }
    
    })
}

procesarPedido('Teclado', 3)