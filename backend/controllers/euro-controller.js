import * as db from '../database/init.js'

//get all
export function getAllEurovisions(req, res) {
    const country = req.query.country;
    if (country === undefined || country.length === 0) {
        // Return all eurovisions
        return res.status(200).json(db.getAllEurovisions());
    }
    if (db.getEurovisionByCountry(country) === undefined){
        throw {
            status: 404,
            message: `Eurovision with country ${country} does not exist!`
        };
    }
    return res.status(200).json(db.getEurovisionByCountry(country));
}

//get one by year
export function getEurovisionByYear (req, res) {
    const year = parseInt(req.params.year);
    if (db.getEurovisionByYear(year) === undefined){
        throw {
            status: 404,
            message: `Eurovision with year ${year} does not exist!`
        };
    }
    return res.status(200).json(db.getEurovisionByYear(year));
}



//post eurovision
export function postEurovision(req, res){
    const newEuro = req.body;
    checkBodyInput(newEuro);

    db.postEurovision(newEuro);
    return res.status(201).json(db.getEurovisionByYear(newEuro.year));

}

//delete eurovision by year
export function deleteEuroByYear(req, res) {
    const year = parseInt(req.params.year);
    if (db.getEurovisionByYear(year) === undefined){
        throw {
            status: 404,
            message: `Eurovision from year ${year} does not exist!`
        };
    }
    db.deleteEurovision(year);

    return res.status(200).send(`Eurovision from year ${year} is successfully deleted!`);
}

//edit eurovision by year
export function editEurovisionByYear (req, res) {
    const updatedEurovisionYear = parseInt(req.params.year);

    if (db.getEurovisionByYear(updatedEurovisionYear) === undefined){
        throw {
            status: 404,
            message: `Eurovision from year ${updatedEurovisionYear} does not exist!`
        };
    }
    const updatedData = req.body;

    if (updatedData.year !== updatedEurovisionYear) {
        throw {
            status: 400,
            message: `Eurovision path variable and body variable are not the same!`
        };
    }

    checkBodyInput(updatedData);
    db.editEurovision(updatedData);

    return res.status(200).json(`Eurovision from year ${updatedEurovisionYear} is successfully updated!`);
}

//check body input
function checkBodyInput(newEuro){
    if (!newEuro) {
        throw {
            status: 400,
            message: ['No data provided']
        };
    }

    const errors = [];
    if (newEuro.year === undefined || newEuro.year > 2025 || newEuro.year < 1956) {
        errors.push('Required year attribute is missing or invalid!');
    }
    if (newEuro.country === undefined || newEuro.country.length === 0) {
        errors.push('Required country attribute (string) is missing!');
    }
    if (newEuro.firstSemiFinalDate === undefined || newEuro.firstSemiFinalDate.length === 0) {
        errors.push('Required date for First Semi-Final attribute (string) is missing!');
    }
    if (newEuro.secondSemiFinalDate === undefined || newEuro.secondSemiFinalDate.length === 0) {
        errors.push('Required date for Second Semi-Final attribute (string) is missing!');
    }
    if (newEuro.finalDate === undefined || newEuro.finalDate.length === 0) {
        errors.push('Required date for Final attribute (string) is missing!');
    }
    if (newEuro.winner === undefined || newEuro.winner.length === 0) {
        errors.push('Required winner attribute (string) is missing!');
    }
    if (newEuro.winnerSong === undefined || newEuro.winnerSong.length === 0) {
        errors.push('Required winner song attribute (string) is missing!');
    }
    if (newEuro.description === undefined || newEuro.description.length === 0) {
        errors.push('Required description attribute (string) is missing!');
    }

    if (errors.length > 0){
        throw {
            status: 400,
            message: errors
        };
    }
}

export function findEurovisionByYear(year) {
    return db.getEurovisionByYear(year); // assuming this returns the data or undefined
}