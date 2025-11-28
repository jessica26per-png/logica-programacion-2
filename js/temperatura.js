const celsiusToFahrenheit = (celsius) => (celsius * 9/5) + 32;
const celsiusToKelvin = (celsius) => celsius + 273.15;

function procesarTemperatura() {
    const inputElement = document.getElementById('celsiusInput');
    const entrada = inputElement.value;

    const tempCelsius = Number(entrada);

    const resultadoDiv = document.getElementById('resultado');

    if (isNaN(tempCelsius) || entrada.trim() === "") {
        resultadoDiv.innerHTML = '<p>Error: Por favor, ingrese un número válido.</p>';
    
    }


};
