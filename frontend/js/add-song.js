const urlParams = new URLSearchParams(window.location.search);
const euroYear = urlParams.get('year');
const songId = urlParams.get('id');

if(songId && songId > 0){
    document.getElementById('h1-song').innerText = 'Edit Song';
    fillForm();
}

const errorDiv = document.getElementById('error-song');

document.getElementById('add-song-form').addEventListener('submit', async function(event) {
    event.preventDefault();

    let song = {
        name: document.getElementById('song-title').value,
        artistName: document.getElementById('song-artist-name').value
    };

    if (songId && songId > 0) {
        await editSong(song);
    } else {
        await postNewSong(song);
    }
});

async function postNewSong(song){
    console.log('song', song);
    try {
        const response = await fetch(`http://localhost:3000/eurovisions/${euroYear}/songs`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(song)
        });
        const responseBody = await response.json();

        if (response.status === 201){
            alert(`Succesfully added new song to Eurovision year ${euroYear}!`);
            window.location.href = 'eurovisions.html';
        } else if (response.status === 400){
            showError('Something went wrong: ' + responseBody.message);
        } else {
            showError('Something went wrong: an unexpected error with statuscode ' + response.status);
        }

    } catch (e) {
        console.log('post song error', e.message);
    }
}

function showError(message){
    errorDiv.innerText = message;
    errorDiv.style.display = 'block';
}

async function fillForm() {
    try {
        const response = await fetch(`http://localhost:3000/eurovisions/${euroYear}/songs?id=${songId}`);

        if (response.status === 404){
            showError('Something went wrong: ' + responseBody.message);
        } else if (response.status === 500){
            showError('Something went wrong: ' + responseBody.message);
        }

        const song = await response.json();
        document.getElementById('song-title').value = song.name;
        document.getElementById('song-artist-name').value = song.artistName;

    } catch (e) {
        console.log(e);
    }
}

async function editSong(song){
    song.id = parseInt(songId);

    try {
        const response = await fetch(`http://localhost:3000/eurovisions/${euroYear}/songs/${songId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(song)
        });
        const responseBody = await response.json();
        console.log('test status', response.status);

        if (response.status === 200){
            alert(`Successfully edited song-attributes for song with id ${songId}!`);
            window.location.href = `./eurovisions.html`;
        } else if (response.status === 400) {
            showError('Something went wrong: ' + responseBody.message);
        } else if (response.status === 404){
            showError('Something went wrong: ' + responseBody.message);
        } else {
            showError('Something went wrong: an unexpected error with statuscode ' + response.status);
        }

    } catch (e) {
        console.log('edit song error', e.message);
    }
}