const container = document.querySelector('.main-container')

async function loadWeeklyData() {

    const data = await fetch('./data.json');
    const stats = await data.json()
    appendStats(stats, 'weekly')
}

loadWeeklyData()

function appendStats(stats, timeframe) {
    stats.forEach(e => {

        const insert = `<article class="stat"><div class="stat__icon"></div></article>`

        container.insertAdjacentHTML('beforeend', insert)
    })
    
}