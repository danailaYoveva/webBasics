const urlParams = new URLSearchParams(window.location.search);
const euroYear = urlParams.get('year');

if(euroYear && euroYear > 0){
    document.getElementById('h1-title').innerText = 'Edit Eurovision';
    fillForm();
}

const errorDiv = document.getElementById('error-message');

document.getElementById('add-eurovision-form').addEventListener('submit', async function(event) {
    event.preventDefault();

    let euro = {
        year: document.getElementById('euro-year').value,
        country: document.getElementById('euro-country').value,
        winner: document.getElementById('euro-winner').value,
        winnerSong: document.getElementById('euro-song').value,
        firstSemiFinalDate: document.getElementById('euro-first-date').value,
        secondSemiFinalDate: document.getElementById('euro-second-date').value,
        finalDate: document.getElementById('euro-final-date').value,
        description: document.getElementById('euro-description').value
    };

    if (euroYear && euroYear > 0) {
        await editEurovision(euro);
    } else {
        await postNewEuro(euro);
    }
});

async function postNewEuro(euro){
    try {
        const response = await fetch('http://localhost:3000/eurovisions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(euro)
        });
        const responseBody = await response.json();
        console.log('test status', response.status);

        if (response.status === 201){
            alert(`Succesfully added new eurovision with year ${euro.year}!`);
            window.location.href = 'eurovisions.html';
        } else if (response.status === 400){
            showError('Something went wrong: ' + responseBody.message);
        } else {
            showError('Something went wrong: an unexpected error with statuscode ' + response.status);
        }

    } catch (e) {
        console.log('post euro error', e.message);
    }
}

function showError(message){
    errorDiv.innerText = message;
    errorDiv.style.display = 'block';
}

async function fillForm() {
    try {
        const response = await fetch('http://localhost:3000/eurovisions/' + euroYear);

        if (response.status === 404){
            showError('Something went wrong: ' + responseBody.message);
        } else if (response.status === 500){
            showError('Something went wrong: ' + responseBody.message);
        }

        const euro = await response.json();
        document.getElementById('euro-year').value = euro.year;
        document.getElementById('euro-country').value = euro.country;
        document.getElementById('euro-winner').value = euro.winner;
        document.getElementById('euro-song').value = euro.winnerSong;
        document.getElementById('euro-first-date').value = euro.firstSemiFinalDate;
        document.getElementById('euro-second-date').value = euro.secondSemiFinalDate;
        document.getElementById('euro-final-date').value = euro.finalDate;
        document.getElementById('euro-description').value = euro.description;

    } catch (e) {
        console.log(e);
    }
}

async function editEurovision(euro){
    euro.year = parseInt(euroYear);
    console.log(euro);
    console.log('http://localhost:3000/eurovisions/' + euroYear);
    try {
        const response = await fetch(`http://localhost:3000/eurovisions/${euroYear}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(euro)
        });
        const responseBody = await response.json();
        console.log('test status', response.status);

        if (response.status === 200){
            alert(`Successfully edited eurovision-attributes for year ${euroYear}!`);
            window.location.href = 'eurovisions.html';
        } else if (response.status === 400) {
            showError('Something went wrong: ' + responseBody.message);
        } else if (response.status === 404){
            showError('Something went wrong: ' + responseBody.message);
        } else {
            showError('Something went wrong: an unexpected error with statuscode ' + response.status);
        }

    } catch (e) {
        console.log('edit euro error', e.message);
    }
}