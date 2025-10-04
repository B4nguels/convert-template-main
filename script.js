USD = 5.34
EUR = 5.20
GBP = 6.10

description = document.getElementById('description')
resultEL = document.getElementById('result')
footer = document.querySelector('footer')
input = document.getElementById('amount')
moeda = document.getElementById('currency');
form = document.querySelector('form')

input.addEventListener('input', () => {
    const regex = /\D+/g;
    input.value = input.value.replace(regex, '');
})

form.onsubmit = (event) => {
    event.preventDefault();
    

    switch (moeda.value) {
        case 'USD':
            convert(input.value, USD, 'U$');
            break
        case 'EUR':
            convert(input.value, EUR, '€');
            break
        case 'GBP':
            convert(input.value, GBP, '£');
            break
    }
}

function convert(amount, price, symbol) {
    
    footer.style.display = 'block';
    result = (parseFloat(amount) * price).toFixed(2)
    console.log(result)

    description.innerHTML = `<span> ${symbol} 1 = R$ ${price}</span>`;
    resultEL.innerHTML = `<strong>R$ ${result}</strong>`;

    

}