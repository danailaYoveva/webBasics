import * as db from '../database/init.js';
import {findEurovisionByYear } from "./euro-controller.js";

//retrieve songs for eurovision
export async function getSongsForEurovision(req, res) {
    const id = parseInt(req.query.id);
    const year = parseInt(req.params.year);

    if (!isNaN(id)) {
        // Fetch song by ID
        const song = db.getSongById(id);
        if (!song) {
            return res.status(404).json({ message: `Song with id ${id} not found.` });
        }
        return res.status(200).json(song);
    }

    if (isNaN(year)) {
        return res.status(400).json({ message: 'Invalid year parameter' });
    }

    const euro = findEurovisionByYear(year);
    if (!euro) {
        return res.status(404).json({ message: `Eurovision with year ${year} does not exist!` });
    }


    return res.status(200).json(db.getSongByEuroYear(year));
}

export function postSong(req, res){
    const newSong = req.body;
    newSong.euroYear = req.params.year;
    checkBodyInput(newSong);

    db.postSong(newSong);
    return res.status(201).json(newSong);
}

export function deleteSong(req, res) {
    const id = parseInt(req.params.id);
    if (db.getSongById(id) === undefined){
        throw {
            status: 404,
            message: `Song with id ${id} does not exist!`
        };
    }
    db.deleteSong(id);
    return res.status(200).send(`Song with id ${id} is successfully deleted!`);
}

export function editSong (req, res) {
    const updatedSongId = parseInt(req.params.id);
    if (db.getSongById(updatedSongId) === undefined){
        throw {
            status: 404,
            message: `Song with id ${updatedSongId} does not exist!`
        };
    }

    const updatedData = req.body;

    if (updatedData.id !== updatedSongId) {
        throw {
            status: 400,
            message: `Song path variable and body variable are not the same!`
        };
    }

    checkBodyInput(updatedData);
    db.editSong(updatedData);

    return res.status(200).json(`Song with id ${updatedSongId} is successfully updated!`);
}

//check body input
function checkBodyInput(newSong){
    if (!newSong) {
        throw {
            status: 400,
            message: ['No data provided']
        };
    }

    const errors = [];

    if (newSong.name === undefined || newSong.name.length === 0) {
        errors.push('Required song title attribute (string) is missing!');
    }
    if (newSong.artistName === undefined || newSong.artistName.length === 0) {
        errors.push('Required artist name attribute (string) is missing!');
    }

    if (errors.length > 0){
        throw {
            status: 400,
            message: errors
        };
    }
}