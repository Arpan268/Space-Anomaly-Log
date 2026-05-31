const eventsource = new EventSource('/api/telemetryData')

const telemetry = document.querySelector('#telemetry')
telemetry.innerHTML = "<h3 style='text-align: center; width: 100%; font-weight: bold;'>Loading ship telemetry data...</h3>"

eventsource.onmessage = (event) => {
    const data = JSON.parse(event.data)
    const formattedTime = new Date(data.timestamp).toLocaleTimeString()

    telemetry.innerHTML = `
    <article id = 'telemetry-data'>
    <p><span class = 'text-bold'>TimeStamp:</span> ${formattedTime}</p>
    <p><span class = 'text-bold'>Core Temperature:</span> ${data.coreTemperature}</p>
    <p><span class = 'text-bold'>Radiation Level:</span> ${data.radiationLevel}</p>
    <p><span class = 'text-bold'>Hull Integrity:</span> ${data.hullIntegrity}</p>
    <p><span class = 'text-bold'>Power Output:</span> ${data.powerOutput}</p>
    <p><span class = 'text-bold'>Velocity:</span> ${data.velocity}</p>
    <p><span class = 'text-bold'>Coordinates:</span> X: ${data.coordinates.x} Y: ${data.coordinates.y} Z: ${data.coordinates.z}</p>
    <p><span class = 'text-bold'>Status:</span> ${data.status}</p>
    </article>
    `
}

eventsource.onerror = () => {
    telemetry.textContent = "There was an error loading the telemetry data. Please try again later"
}