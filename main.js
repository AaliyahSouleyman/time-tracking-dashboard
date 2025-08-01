async function loadWeeklyData() {

    const data = await fetch('./data.json');
    const stats = await data.json()
    console.log(stats)
}

loadWeeklyData()