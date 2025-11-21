class Alcancia {
    constructor() {
        this.saldo = parseFloat(localStorage.getItem("saldo")) || 0;
        this.movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];
    }

    ahorrar(cantidad) {
        this.saldo += cantidad;

        const movimiento = {
            tipo: "Ahorro",
            cantidad,
        };

        this.movimientos.push(movimiento);
        this.guardar();
    }

    retirar(cantidad) {
        if (cantidad > this.saldo) {
            return false;
        }

        this.saldo -= cantidad;

        const movimiento = {
            tipo: "Retiro",
            cantidad,
            fecha: new Date().toLocaleString()
        };

        this.movimientos.push(movimiento);
        this.guardar();
        return true;
    }

    guardar() {
        localStorage.setItem("saldo", this.saldo);
        localStorage.setItem("movimientos", JSON.stringify(this.movimientos));
    }
}

const alcancia = new Alcancia();

document.getElementById("formAhorro").addEventListener("submit", function(e){
    e.preventDefault();
    const cantidad = parseFloat(document.querySelector('input[name="monto"]:checked').value);
    alcancia.ahorrar(cantidad);
    mostrarMovimientos();
});

document.getElementById("formRetiro").addEventListener("submit", function(e){
    e.preventDefault();
    const cantidad = parseFloat(document.getElementById("cantidadRetiro").value);
    const ok = alcancia.retirar(cantidad);
    mostrarMovimientos();
});

function mostrarMovimientos(){
    document.getElementById("saldoTotal").innerHTML = `<strong>Saldo Actual: $${alcancia.saldo}</strong>`;
    const lista = document.getElementById("listaMovimientos");
    const datos = alcancia.movimientos;

    let tabla = `
        <table border="1">
            <tr>
                <th>Tipo</th>
                <th>Cantidad</th>
            </tr>
    `;

    datos.forEach(m => {
        tabla += `
            <tr>
                <td>${m.tipo}</td>
                <td>$${m.cantidad}</td>
            </tr>
        `;
    });

    tabla += `</table>`;
    lista.innerHTML = tabla;
}

document.addEventListener("DOMContentLoaded", mostrarMovimientos);
