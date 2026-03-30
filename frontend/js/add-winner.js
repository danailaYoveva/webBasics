const urlParams = new URLSearchParams(window.location.search);
const winnerYear = urlParams.get('year');

if(winnerYear && winnerYear > 0){
    document.getElementById('h1-winner').innerText = 'Edit Winner';
    fillForm();
}

const errorDiv = document.getElementById('error-winner');

document.getElementById('add-winner-form').addEventListener('submit', async function(event) {
    event.preventDefault();

    let winner = {
        year: document.getElementById('winner-year').value,
        country: document.getElementById('winner-country').value,
        name: document.getElementById('winner-name').value,
        age: document.getElementById('winner-age').value,
        songName: document.getElementById('winner-song').value,
        description: document.getElementById('winner-description').value,
        pictureUrl: document.getElementById('winner-url').value
    };

    if (winnerYear && winnerYear > 0) {
        await editWinner(winner);
    } else {
        await postNewWinner(winner);
    }
});

async function postNewWinner(winner){
    try {
        const response = await fetch('http://localhost:3000/winners', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(winner)
        });
        const responseBody = await response.json();
        console.log('test status', response.status);

        if (response.status === 201){
            alert(`Succesfully added new winner with year ${winner.year}!`);
            window.location.href = 'winners.html';
        } else if (response.status === 400){
            showError('Something went wrong: ' + responseBody.message);
        } else {
            showError('Something went wrong: an unexpected error with statuscode ' + response.status);
        }

    } catch (e) {
        console.log('post winner error', e.message);
    }
}

function showError(message){
    errorDiv.innerText = message;
    errorDiv.style.display = 'block';
}

async function fillForm() {
    try {
        const response = await fetch('http://localhost:3000/winners/' + winnerYear);

        if (response.status === 404){
            showError('Something went wrong: ' + responseBody.message);
        } else if (response.status === 500){
            showError('Something went wrong: ' + responseBody.message);
        }

        const winner = await response.json();
        document.getElementById('winner-year').value = winner.year;
        document.getElementById('winner-country').value = winner.country;
        document.getElementById('winner-name').value = winner.name;
        document.getElementById('winner-age').value = winner.age;
        document.getElementById('winner-song').value = winner.songName;
        document.getElementById('winner-description').value = winner.description;
        document.getElementById('winner-url').value = winner.pictureUrl;

    } catch (e) {
        console.log(e);
    }
}

async function editWinner(winner){
    winner.year = parseInt(winnerYear);
    console.log(winner);
    console.log('http://localhost:3000/winners/' + winnerYear);
    try {
        const response = await fetch(`http://localhost:3000/winners/${winnerYear}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(winner)
        });
        const responseBody = await response.json();
        console.log('test status', response.status);

        if (response.status === 200){
            alert(`Successfully edited winner-attributes for year ${winnerYear}!`);
            window.location.href = 'winners.html';
        } else if (response.status === 400) {
            showError('Something went wrong: ' + responseBody.message);
        } else if (response.status === 404){
            showError('Something went wrong: ' + responseBody.message);
        } else {
            showError('Something went wrong: an unexpected error with statuscode ' + response.status);
        }

    } catch (e) {
        console.log('edit winner error', e.message);
    }
}

