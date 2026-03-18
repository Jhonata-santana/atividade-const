const PRODUCT_PRICE = 50;
const DELIVERY_FEE = 10;
const DISCOUNT_THRESHOLD = 200;
const DISCOUNT_AMOUNT = 20;
function calculateTotal() {
    const customerName = document.getElementById('customerName').value;
    const quantity = parseInt(document.getElementById('quantity').value);
    const productTotal = PRODUCT_PRICE * quantity;
    const deliveryTotal = DELIVERY_FEE;
    let discount = 0;
    if (productTotal > DISCOUNT_THRESHOLD) {
        discount = DISCOUNT_AMOUNT;
    }
    const finalTotal = productTotal + deliveryTotal - discount;
    document.getElementById('summary').innerHTML = `
        <p>Nome do Cliente: ${customerName}</p>
        <p>Valor dos Produtos: R$ ${productTotal.toFixed(2)}</p>
        <p>Taxa de Entrega: R$ ${deliveryTotal.toFixed(2)}</p>
        <p>Desconto Aplicado: R$ ${discount.toFixed(2)}</p>
        <p><strong>Valor Total: R$ ${finalTotal.toFixed(2)}</strong></p>
    `;
}