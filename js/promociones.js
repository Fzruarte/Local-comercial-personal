document.addEventListener('DOMContentLoaded', function() {
    const calcularBtn = document.getElementById('calcularBtn');
    calcularBtn.addEventListener('click', calcularPromociones);
});

function calcularPromociones() {
    const productosInputs = [
        { id: 'rosas_cant' },
        { id: 'primavera_cant' },
        { id: 'elegancia_cant' },
        { id: 'Vibrante_cant' }
    ];

    let totalSinDescuento = 0;
    let descuentoTotal = 0;
    let itemsComprados = []; 

    productosInputs.forEach(function(item) {
        const cantidadInput = document.getElementById(item.id);
        
        if (!cantidadInput) return; 
        
        const cantidad = parseInt(cantidadInput.value) || 0;
        const precio = parseInt(cantidadInput.getAttribute('data-precio')); 
        
        totalSinDescuento += cantidad * precio;
        
        for (let i = 0; i < cantidad; i++) {
            itemsComprados.push(precio);
        }
    });

    //  DESCUENTOS
    
    // Ordenar de menor a mayor precio para aplicar descuentos al ítem más barato en el 3x2.
    itemsComprados.sort(function(a, b) { return a - b; }); 

    // 3x2 en productos seleccionados.
    let descuento3x2 = 0;
    for (let i = 0; i < itemsComprados.length; i++) {
        // Por cada grupo de 3, se descuenta el precio del ítem más barato del trío.
        if ((i + 1) % 3 === 0) {
            descuento3x2 += itemsComprados[i]; 
        }
    }
    descuentoTotal += descuento3x2;

    // Total después del 3x2
    let totalDespuesDeDescuentos = totalSinDescuento - descuentoTotal;
    
    // 10% de descuento por compras superiores a $60.000.
    let descuentoPromoC = 0;
    
    if (totalDespuesDeDescuentos > 60000) { 
        descuentoPromoC = totalDespuesDeDescuentos * 0.10;
        descuentoTotal += descuentoPromoC;
    }

    
    const totalFinal = totalSinDescuento - descuentoTotal;

    // resultado final
    document.getElementById('totalSinDesc').textContent = `$${totalSinDescuento.toLocaleString('es-AR')}`;
    document.getElementById('descuentoAplicado').textContent = `$${Math.round(descuentoTotal).toLocaleString('es-AR')}`;
    document.getElementById('totalFinal').textContent = `$${Math.round(totalFinal).toLocaleString('es-AR')}`;
}