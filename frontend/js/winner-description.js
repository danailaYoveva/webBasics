const urlParams = new URLSearchParams(window.location.search);
const yearWinner = urlParams.get('year');

async function getDescription(){
    const response = await fetch('http://localhost:3000/winners/' + yearWinner);
    const data = await response.json();
    loadWinnerDescription(data);
}

getDescription();

function loadWinnerDescription(winner){
    const edit = document.getElementById('edit-winner');
    edit.href = './add-winner.html?year=' + winner.year;
    const name = document.getElementById('singer-name');
    name.append(winner.name);
    const photo = document.getElementById('winner-photo');
    photo.src= winner.pictureUrl;
    const country = document.getElementById('winner-country');
    country.append(winner.country);
    const songName = document.getElementById('winner-song-name');
    songName.append(winner.songName);
    const age = document.getElementById('winner-age');
    age.append(winner.age);
    const description = document.getElementById('winner-description');
    description.append(winner.description);
}

async function deleteWinner(){
    try {
        const response = await fetch(`http://localhost:3000/winners/${yearWinner}`, {
            method: 'DELETE'
        });

        if (response.status === 200) {
            alert(`Successfully deleted Winner with year ${yearWinner}`);
            window.location.href = 'winners.html';
        } else if (response.status === 404) {
            alert('Winner not found.');
        } else {
            alert(`Unexpected error: ${response.status}`);
        }
    } catch (e) {
        console.error('Error deleting Winner:', e.message);
    }
}