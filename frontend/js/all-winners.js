const bodyList = document.getElementById('winners-list');

async function getWinners(){
    const response = await fetch('http://localhost:3000/winners');
    const data = await response.json();
    loadWinners(data);
}

getWinners();

function loadWinners(winners){
    for(const winner of winners){
        const a = document.createElement('a');
        a.href = './winner-description.html?year=' + winner.year;
        const container = document.createElement('div');
        container.classList.add('eurovision-option-container');
        const img = document.createElement('img');
        img.classList.add('img-option');
        img.src = winner.pictureUrl;
        const p = document.createElement('p');
        p.classList.add('p-option');
        const name = document.createElement('p');
        const year = document.createElement('p');

        name.innerText = winner.name;
        year.innerText = winner.year;

        p.append(name, " ", "-", " ", year);
        container.append(img, p);
        a.append(container)
        bodyList.append(a)
    }
}

const errorDiv = document.getElementById('error-message-winners');


document.getElementById('search-winners').addEventListener('submit', async function(event) {
    event.preventDefault();

    bodyList.innerHTML='';

    const year = document.getElementById('search-year').value.trim();
    const name = document.getElementById('name-search').value.trim();

    try {
        if (year) {
            const response = await fetch(`http://localhost:3000/winners/${year}`);
            const result = await response.json();
            if(response.status === 404){
                showError(result.message)
            } else {
                loadWinners([result]);
            }
        } else if (name) {
            const response = await fetch(`http://localhost:3000/winners?name=${name}`);
            const result = await response.json();
            if(response.status === 404){
                showError(result.message)
            } else {
                loadWinners([result]);
            }
        } else {
            alert('Please enter a year or name to search.');
        }
    } catch (error) {
        console.error('Search error:', error);
        document.getElementById('search-results').innerText = 'Error fetching results.';
    }

});

function showError(message){
    errorDiv.innerText = message;
    errorDiv.style.display = 'block';
}