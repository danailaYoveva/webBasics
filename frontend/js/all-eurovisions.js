

const bodyEuro = document.getElementById('list-eurovisions');

async function getEurovisions(){
    const response = await fetch('http://localhost:3000/eurovisions');
    const data = await response.json();
    loadEurovisions(data);
}

getEurovisions();

function loadEurovisions(eurovisions){
    for (const euro of eurovisions){
        const a = document.createElement('a');
        a.href = './eurovision-description.html?year=' + euro.year;
        const container = document.createElement('div');
        container.classList.add('eurovision-option-container');
        const img = document.createElement('img');
        img.classList.add('img-option');
        img.src = './pictures/eurovision-2025.jpg';
        const p = document.createElement('p');
        p.classList.add('p-option');
        const country = document.createElement('p');
        const year = document.createElement('p');

        country.innerText = euro.country;
        year.innerText = euro.year;

        p.append(country, " ", "-", " ", year);
        container.append(img, p);
        a.append(container)
        bodyEuro.append(a)

    }
}
const errorDiv = document.getElementById('error-message-eurovisions');


document.getElementById('search-form').addEventListener('submit', async function(event) {
    event.preventDefault();

    bodyEuro.innerHTML='';

    const year = document.getElementById('year-search').value.trim();
    const country = document.getElementById('country-search').value.trim();

    try {
        if (year) {
            const response = await fetch(`http://localhost:3000/eurovisions/${year}`);
            const result = await response.json();
            if(response.status === 404){
                showError(result.message)
            } else {
                loadEurovisions([result]);
            }
        } else if (country) {
            const response = await fetch(`http://localhost:3000/eurovisions?country=${country}`);
            const result = await response.json();
            if(response.status === 404){
                showError(result.message)
            } else {
                loadEurovisions([result]);
            }
        } else {
            alert('Please enter a year or country to search.');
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
