
const urlParams = new URLSearchParams(window.location.search);
const euroYear = urlParams.get('year');
const bodyTable = document.getElementById('song-table');

async function getDescription(){
    const response = await fetch('http://localhost:3000/eurovisions/' + euroYear);
    const data = await response.json();
    loadEurovisionDescription(data);
}
getDescription();
generateSongTable();

function loadEurovisionDescription(eurovision){
    const edit = document.getElementById('edit');
    edit.href = './add-eurovision.html?year=' + eurovision.year;
    const heading = document.getElementById('heading-description');
    heading.append(eurovision.year + " - " + eurovision.country)
    const text = document.getElementById('description-text');
    text.append(eurovision.description)
    const winner = document.getElementById('winner');
    winner.append(eurovision.winner);
    const song = document.getElementById('song');
    song.append(eurovision.winnerSong);
    const firstDate = document.getElementById('first-date');
    firstDate.append(eurovision.firstSemiFinalDate);
    const secondDate = document.getElementById('second-date');
    secondDate.append(eurovision.secondSemiFinalDate);
    const finalDate = document.getElementById('final-date');
    finalDate.append(eurovision.finalDate);
}

async function generateSongTable(){
    const response = await fetch(`http://localhost:3000/eurovisions/${euroYear}/songs`)
    const songs = await response.json();
    for(const song of songs){
        const tr = document.createElement('tr');
        const tdTitle = document.createElement('td');
        tdTitle.classList.add('table-info-text');
        tdTitle.innerText = song.name;
        const tdArtistName = document.createElement('td');
        tdArtistName.classList.add('table-info-text');
        tdArtistName.innerText = song.artistName;
        const tdButtons = document.createElement('td');
        tdButtons.style.display = "flex";
        tdButtons.style.flexDirection = "row";
        tdButtons.style.padding = "20px 0";
        const editButton = document.createElement('a');
        editButton.classList.add('add-button')
        editButton.innerText = '*Edit'
        editButton.href = './add-song.html?id=' + song.id;
        const deleteButton = document.createElement('a');
        deleteButton.classList.add('add-button')
        deleteButton.innerText = '-Delete'
        deleteButton.onclick = function(){deleteSong(song.id)};

        tdButtons.append(editButton, deleteButton);
        tr.append(tdTitle, tdArtistName, tdButtons)
        bodyTable.append(tr);
    }

}
const addSongButton = document.getElementById('add-song')
addSongButton.href = 'add-song.html?year=' + euroYear;

async function deleteEurovision(){
    try {
        const response = await fetch(`http://localhost:3000/eurovisions/${euroYear}`, {
            method: 'DELETE'
        });

        if (response.status === 200) {
            alert(`Successfully deleted Eurovision with year ${euroYear}`);
            window.location.href = 'eurovisions.html';
        } else if (response.status === 404) {
            alert('Eurovision not found.');
        } else {
            alert(`Unexpected error: ${response.status}`);
        }
    } catch (e) {
        console.error('Error deleting Eurovision:', e.message);
    }
}

async function deleteSong(songId){
    try {
        const response = await fetch(`http://localhost:3000/eurovisions/${euroYear}/songs/${songId}`, {
            method: 'DELETE'
        });

        if (response.status === 200) {
            alert(`Successfully deleted song from Eurovision year ${euroYear}`);
            window.location.href = 'eurovisions.html';
        } else if (response.status === 404) {
            alert('Song not found.');
        } else {
            alert(`Unexpected error: ${response.status}`);
        }
    } catch (e) {
        console.error('Error deleting Eurovision:', e.message);
    }
}


