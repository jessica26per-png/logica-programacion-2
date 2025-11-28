const celsiusToFahrenheit = (celsius) => (celsius * 9/5) + 32;
const celsiusToKelvin = (celsius) => celsius + 273.15;

function procesarTemperatura() {
    const inputElement = document.getElementById('celsiusInput');
    const entrada = inputElement.value;

    const tempCelsius = Number(entrada);

    const resultadoDiv = document.getElementById('resultado');

    if (isNaN(tempCelsius) || entrada.trim() === "") {
        resultadoDiv.innerHTML = '<p>Error: Por favor, ingrese un número válido.</p>';
        return;
    }

    const tempFahrenheit = celsiusToFahrenheit(tempCelsius);
    const tempKelvin = celsiusToKelvin(tempCelsius);

    resultadoDiv.innerHTML = `
    <p>Ingresa la temperatura: <strong>${tempCelsius}</strong></p>
        <p>G Kelvin <strong>${tempKelvin.toFixed(2)}</strong></p>
        <p>G fahrenheit <strong>${tempFahrenheit.toFixed(2)}</strong></p>
    `;


};
