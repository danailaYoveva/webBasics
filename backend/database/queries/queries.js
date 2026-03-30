//Eurovisions queries
export const getAllEurovisions = `SELECT * FROM eurovisions;`;

export const getEurovisionByYear = `SELECT * FROM eurovisions WHERE year = ?;`;

export const getEurovisionByCountry = `SELECT * FROM eurovisions WHERE LOWER(country) LIKE LOWER(?)`;

export const postEurovision = `INSERT INTO eurovisions (
      country,
      year,
      firstSemiFinalDate,
      secondSemiFinalDate,
      finalDate,
      winner,
      winnerSong,
      description
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?);`;

export const deleteEurovision = `DELETE FROM eurovisions WHERE year = ?;`

export const editEurovision = `UPDATE eurovisions
        SET country = ?,
            firstSemiFinalDate = ?,
            secondSemiFinalDate = ?,
            finalDate = ?,
            winner = ?,
            winnerSong = ?,
            description = ?
        WHERE year = ?;`

//Winner queries
export const getAllWinners = `SELECT * FROM winners;`;

export const getWinnerByYear = `SELECT * FROM winners WHERE year = ?;`;

export const getWinnerByName = `SELECT * FROM winners WHERE LOWER(name) LIKE LOWER(?)`;

export const postWinner = `INSERT INTO winners (
    year,
        country,
        name,
        age,
        songName,
        description,
        pictureUrl)
        VALUES (?, ?, ?, ?, ?, ?, ?);`;

export const deleteWinner = `DELETE FROM winners WHERE year = ?`

export const editWinner = `UPDATE winners
    SET country = ?,
        name = ?,
        age = ?,
        songName = ?,
        description = ?,
        pictureUrl = ?
    WHERE year = ?;`

//Song queries
export const getSongByEuroYear = `SELECT * FROM songs WHERE euroYear = ?;`;

export const getSongById = `SELECT * FROM songs WHERE id = ?`

export const postSong = `INSERT INTO songs (name, artistName, euroYear)
        VALUES (?, ?, ?);`

export const deleteSong = `DELETE FROM songs WHERE id = ?`

export const editSong = `UPDATE songs
    SET name = ?,
        artistName = ?
        WHERE id = ?;`