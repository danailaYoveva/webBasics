import Database from 'better-sqlite3';
import * as setup from '../database/queries/setup.js';
import * as queries from '../database/queries/queries.js';

let db;
try{
    db = new Database('./db/euro.sqlite');

    db.prepare(setup.withFK).run();
    db.prepare(setup.dropTableEuro).run();
    db.prepare(setup.createEuroTable).run();
    db.prepare(setup.dropWinnerTable).run();
    db.prepare(setup.createWinnerTable).run();
    db.prepare(setup.dropSongTable).run();
    db.prepare(setup.createSongTable).run();

    for (const query of setup.insertEurovision) {
        db.prepare(query).run();
    }

    for (const query of setup.insertWinners) {
        db.prepare(query).run();
    }

    for (const query of setup.insertSongs) {
        db.prepare(query).run();
    }

    console.log("great success");

}catch (e) {
    console.error('Error while initializing db!', e);
}

//initializing eurovisions
export function getAllEurovisions() {
    return db.prepare(queries.getAllEurovisions).all();
}

export function getEurovisionByYear(year) {
    return db.prepare(queries.getEurovisionByYear).get(year);
}

export function getEurovisionByCountry(country) {
    return db.prepare(queries.getEurovisionByCountry).get(`%${country}%`);
}

export function postEurovision(data) {
    return db.prepare(queries.postEurovision).run(
        data.country,
        data.year,
        data.firstSemiFinalDate,
        data.secondSemiFinalDate,
        data.finalDate,
        data.winner,
        data.winnerSong,
        data.description
    );
}

export function deleteEurovision(year) {
    return db.prepare(queries.deleteEurovision).run(year);
}

export function editEurovision(data) {
    return db.prepare(queries.editEurovision).run(
        data.country,
        data.firstSemiFinalDate,
        data.secondSemiFinalDate,
        data.finalDate,
        data.winner,
        data.winnerSong,
        data.description,
        data.year
    );
}

//initializing winners
export function getAllWinners(){
    return db.prepare(queries.getAllWinners).all();
}

export function getWinnerByYear(year) {
    return db.prepare(queries.getWinnerByYear).get(year);
}

export function getWinnerByName(name) {
    return db.prepare(queries.getWinnerByName).get(`%${name}%`);
}

export function postWinner(data) {
    return db.prepare(queries.postWinner).run(
        data.year,
        data.country,
        data.name,
        data.age,
        data.songName,
        data.description,
        data.pictureUrl
    );
}

export function deleteWinner(year) {
    return db.prepare(queries.deleteWinner).run(year);
}

export function editWinner(data) {
    return db.prepare(queries.editWinner).run(
        data.country,
        data.name,
        data.age,
        data.songName,
        data.description,
        data.pictureUrl,
        data.year
    );
}

export function getSongByEuroYear(year){
    return db.prepare(queries.getSongByEuroYear).all(year);
}

export function getSongById(id){
    return db.prepare(queries.getSongById).get(id);
}

export function postSong(data) {
    return db.prepare(queries.postSong).run(
        data.name,
        data.artistName,
        data.euroYear
    );
}

export function deleteSong(id) {
    return db.prepare(queries.deleteSong).run(id);
}

export function editSong(data) {
    return db.prepare(queries.editSong).run(
        data.name,
        data.artistName,
        data.id
    );
}


