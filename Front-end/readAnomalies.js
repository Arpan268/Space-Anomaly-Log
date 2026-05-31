const response = await fetch('/apikey')
const data = await response.json()

const anomalies = document.querySelector('#anomalies')
const loadmore = document.querySelector('#loadmore')
const loadless = document.querySelector('#loadless')
const noanomalies = document.querySelector('#noanomalies')

let baseIndex = 0
const range = 3
let content = ''

function renderAnomalies() {
    if (data.length === 0) {
        noanomalies.style.display = ''
        noanomalies.textContent = 'No anomalies reported yet.'
        loadmore.style.display = 'none'
        loadless.style.display = 'none'
        return
    }
    noanomalies.style.display = 'none'
    const currentRange = data.slice(baseIndex, baseIndex + range)

    currentRange.forEach((item) => {
        content += `
        <article class = 'anomaly'>
        <p><span class = "text-bold">Location:</span> ${item.location}</p>
        <p><span class = "text-bold">Severity:</span> ${item.severity}</p>
        <p class = "desc-text"><span class = "text-bold">Description:</span> ${item.details}</p>

        <button class = "delete-btn" data-id="${item.id}">Delete</button>
        <button class = "update-btn" data-id="${item.id}">Update</button>
        </article>`
    })

    anomalies.innerHTML = content
    baseIndex += range

    if (baseIndex > data.length) {
        loadmore.style.display = 'none'
        loadless.style.display = ''
        loadless.textContent = 'Show Less...'
    }
    else if (baseIndex > range) {
        loadless.style.display = ''
        loadless.textContent = 'Show Less...'
    }
    else if (baseIndex === data.length) {
        loadless.style.display = 'none'
        loadmore.style.display = 'none'
    }
}

function loadLess() {
    anomalies.style.display = 'none'
    const currentRange = data.slice(0, baseIndex - range)
    content = ''

    currentRange.forEach((item) => {
        content += `
        <article class = 'anomaly'>
        <p><span class = "text-bold">Location:</span> ${item.location}</p>
        <p><span class = "text-bold">Severity:</span> ${item.severity}</p>
        <p class = "desc-text"><span class = "text-bold">Description:</span> ${item.details}</p>

        <button class = "delete-btn" data-id="${item.id}">Delete</button>
        <button class = "update-btn" data-id="${item.id}">Update</button>
        </article>`
    })

    anomalies.innerHTML = content
    baseIndex -= range
    anomalies.style.display = ''

    if (baseIndex === 3) {
        loadless.style.display = 'none'
    }
    loadmore.style.display = ''
}

function buttonListeners() {
    const deleteButtons = document.querySelectorAll('.delete-btn')
    const updateButtons = document.querySelectorAll('.update-btn')

    deleteButtons.forEach((button) => {
        button.addEventListener('click', async (event) => {

            const isSure = window.confirm("Are you sure you want to delete this anomaly?")

            if(!isSure)
                return
            
            const id = event.target.getAttribute('data-id')
            const response = await fetch(`/apikey/${id}`, {
                method: 'DELETE'
            })

            if (response.ok) {
                event.target.closest('.anomaly').remove()
            }
        })
    })

    updateButtons.forEach((button) => {
        button.addEventListener('click', async (event) => {
            const id = event.target.getAttribute('data-id')
            const newText = prompt('Enter the new details:')

            if (!newText)
                return

            const response = await fetch(`/apikey/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({data: newText})
            })

            if (response.ok) {
                const card = event.target.closest('.anomaly')
                card.querySelector('.desc-text').innerText = newText
            }
        })
    })
}

renderAnomalies()
buttonListeners()
loadmore.addEventListener('click', renderAnomalies)
loadless.addEventListener('click', loadLess)