const form = document.querySelector('#inputarea')
const locationel = document.querySelector('#location')
const severityel = document.querySelector('#severity')
const detailsel = document.querySelector('#details')
const submitel = document.querySelector('#submit')
const messageel = document.querySelector('#message')

form.addEventListener('submit', async (e) => {
    e.preventDefault()

    const location = locationel.value.trim()
    const severity = severityel.value.trim()
    const details = detailsel.value.trim()

    try {
        if (location && severity && details) {
            const content = {
                "location": location,
                "severity": severity,
                "details": details
            }

            const response = await fetch('/apikey', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(content)
            })

            if (response.ok) {
                messageel.innerHTML = `Anomaly successfully logged. View it <a href = "./readAnomalies.html">here</a>`
                form.reset()
            }
            else {
                messageel.textContent = 'There was an error while logging the anomaly. Please try again!!'
            }
        }

        else {
            messageel.textContent = 'Please fill all the details and try again'
        }
    }
    catch (err) {
        console.log(err)
        messageel.textContent = 'There was an error while logging the anomaly. Please try again'
    }
})