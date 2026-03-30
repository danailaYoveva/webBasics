import * as db from '../database/init.js'

//get all
export function getAllWinners(req, res) {
    const name = req.query.name;
    if (name === undefined || name.length === 0) {
        // Return all winners
        return res.status(200).json(db.getAllWinners());
    }
    if (db.getWinnerByName(name) === undefined){
        throw {
            status: 404,
            message: `Winner with name ${name} does not exist!`
        };
    }
    return res.status(200).json(db.getWinnerByName(name));
}

//get one by year
export function getWinnerByYear (req, res) {
    const year = parseInt(req.params.year);
    if (db.getWinnerByYear(year) === undefined){
        throw {
            status: 404,
            message: `Winner from year ${year} does not exist!`
        };
    }
    return res.status(200).json(db.getWinnerByYear(year));
}

//post winner
export function postWinner(req, res){
    const newWinner = req.body;
    checkBodyInput(newWinner);

    db.postWinner(newWinner);
    return res.status(201).json(db.getWinnerByYear(newWinner.year));

}

//check body input
function checkBodyInput(newWinner){
    if (!newWinner) {
        throw {
            status: 400,
            message: ['No data provided']
        };
    }

    const errors = [];
    if (newWinner.year === undefined || newWinner.year > 2025 || newWinner.year < 1956) {
        errors.push('Required year attribute is missing or invalid!');
    }
    if (newWinner.country === undefined || newWinner.country.length === 0) {
        errors.push('Required country attribute (string) is missing!');
    }
    if (newWinner.name === undefined || newWinner.name.length === 0) {
        errors.push('Required name attribute (string) is missing!');
    }
    if (newWinner.age === undefined || newWinner.age <= 0) {
        errors.push('Required age attribute is missing or invalid!');
    }
    if (newWinner.songName === undefined || newWinner.songName.length === 0) {
        errors.push('Required song name attribute (string) is missing!');
    }
    if (newWinner.pictureUrl === undefined || newWinner.pictureUrl.length === 0) {
        errors.push('Required picture url attribute (string) is missing!');
    }
    if (newWinner.description === undefined || newWinner.description.length === 0) {
        errors.push('Required description attribute (string) is missing!');
    }

    if (errors.length > 0){
        throw {
            status: 400,
            message: errors
        };
    }
}

//delete winner by year
export function deleteWinner(req, res) {
    const year = parseInt(req.params.year);
    if (db.getWinnerByYear(year) === undefined){
        throw {
            status: 404,
            message: `Winner from year ${year} does not exist!`
        };
    }
    db.deleteWinner(year);

    return res.status(200).send(`Winner from year ${year} is successfully deleted!`);
}

//edit winner by year
export function editWinnerByYear (req, res) {
    const updatedWinnerYear = parseInt(req.params.year);

    if (db.getWinnerByYear(updatedWinnerYear) === undefined){
        throw {
            status: 404,
            message: `Winner from year ${updatedWinnerYear} does not exist!`
        };
    }
    const updatedData = req.body;

    if (updatedData.year !== updatedWinnerYear) {
        throw {
            status: 400,
            message: `Winner path variable and body variable are not the same!`
        };
    }

    checkBodyInput(updatedData);
    db.editWinner(updatedData);

    return res.status(200).json(`Winner from year ${updatedWinnerYear} is successfully updated!`);
}