
export const withFK = `PRAGMA foreign_keys = ON`;
export const dropTableEuro = `DROP TABLE IF EXISTS eurovisions;`;

export const createEuroTable = `
    CREATE TABLE IF NOT EXISTS eurovisions(
        country TEXT,
        year INTEGER PRIMARY KEY,
        firstSemiFinalDate TEXT,
        secondSemiFinalDate TEXT,
        finalDate TEXT,
        winner TEXT,
        winnerSong TEXT,
        description TEXT
    );
`;

export const insertEurovision =
    [
        `INSERT INTO eurovisions (country, year, firstSemiFinalDate, secondSemiFinalDate, finalDate, winner, winnerSong, description)
        VALUES ('United Kingdom',
                2023, 
                '2023-05-09', 
                '2023-05-11', 
                '2023-05-13',
                'Sweden', 
                'Tattoo',
                'The Eurovision Song Contest 2023 was held in Liverpool, United Kingdom, on behalf of Ukraine, the winner of the 2022 contest. Due to ongoing conflict in Ukraine, the UK stepped in as host while maintaining strong Ukrainian cultural representation throughout the event. The theme "United by Music" reflected solidarity and the universal power of music to connect people. The contest featured 37 participating countries, and Sweden’s Loreen emerged as the winner with the song "Tattoo." This marked her second Eurovision win and tied Sweden with Ireland for the most Eurovision victories, each with seven wins.'
                )`,
        `INSERT INTO eurovisions (country, year, firstSemiFinalDate, secondSemiFinalDate, finalDate, winner, winnerSong, description)
        VALUES ('Sweden',
                2024,
                '2024-05-07',
                '2024-05-09',
                '2024-05-11',
                'Switzerland',
                'The Code',
                'The Eurovision Song Contest 2024 was held in Malmö, Sweden, following Sweden victory in 2023 with "Tattoo" by Loreen. The event took place at the Malmö Arena, with semi-finals on May 7 and 9, and the grand final on May 11. The contest featured 37 participating countries.Switzerland won the contest with the song "The Code" performed by Nemo, marking the country third Eurovision victory. The event was hosted by Petra Mede and Malin Åkerman, and continued the tradition of uniting nations through music.')`,
        `INSERT INTO eurovisions (country, year, firstSemiFinalDate, secondSemiFinalDate, finalDate, winner, winnerSong, description)
        VALUES ('Switzerland',
                2025,
                '2025-05-13',
                '2025-05-15',
                '2025-05-17',
                'Austria',
                'Wasted Love',
                'The Eurovision Song Contest 2025, the 69th edition of the competition, was held in Basel, Switzerland, following Switzerlands victory in 2024 with "The Code" by Nemo. The semi-finals took place on 13 and 15 May, with the Grand Final on 17 May at the St. Jakobshalle arena. The contest featured 37 participating countries. Austria won the contest with the song "Wasted Love" performed by JJ (Johannes Pietsch), a fusion of classical opera and pop music. JJ received a total of 436 points, comprising 258 from the professional juries and 170 from the televote. The event was hosted by Hazel Brugger, Michelle Hunziker, and Sandra Studer, and continued the tradition of uniting nations through music under the slogan "United by Music".'
                )`
    ]
export const dropWinnerTable = `DROP TABLE IF EXISTS winners;`;

export const createWinnerTable = `
    CREATE TABLE IF NOT EXISTS winners(
        year INTEGER PRIMARY KEY,
        country TEXT,
        name TEXT,
        age INTEGER,
        songName TEXT,
        description TEXT,
        pictureUrl TEXT
    );
`;

export const insertWinners = [
    `INSERT INTO winners (
        year,
        country,
        name,
        age,
        songName,
        description,
        pictureUrl
    ) VALUES (
                 2025,
                 'Austria',
                 'JJ',
                 24,
                 'Wasted Love',
                 'JJ, a 24-year-old Filipino-Austrian countertenor, won Eurovision 2025 with his song "Wasted Love," blending operatic vocals with pop and techno elements.',
                 'https://www.billboard.com/wp-content/uploads/2025/05/jj-austria-eurovision-2025-winner-billboard-1548.jpg'
             );`,

    `INSERT INTO winners (year,
                          country,
                          name,
                          age,
                          songName,
                          description,
                          pictureUrl)
     VALUES (2024,
             'Switzerland',
             'Nemo',
             24,
             'The Code',
             'Nemo made history by winning Eurovision 2024 for Switzerland with "The Code" — a genre-bending, operatic pop song celebrating non-binary identity. They delivered a visually stunning and vocally powerful performance that captured Europes vote.',
            'https://www.politico.eu/cdn-cgi/image/width=1160,height=773,quality=80,onerror=redirect,format=auto/wp-content/uploads/2024/05/12/GettyImages-2151466563.jpg'
             );`,
    `INSERT INTO winners (year,
                          country,
                          name,
                          age,
                          songName,
                          description,
                          pictureUrl)
     VALUES (2023,
             'Sweden',
             'Loreen',
             39,
             'Tattoo',
             'Loreen won Eurovision 2023 for Sweden with the powerful ballad "Tattoo", becoming the first woman to win the contest twice. Her iconic performance solidified Swedens position as a Eurovision powerhouse.',
            'https://pix.eurovisionworld.com/pix/loreen-wins-eurovision-song-contest-2023.jpg'             );
`
]

export const dropSongTable = `DROP TABLE IF EXISTS songs;`;

export const createSongTable =
    `
    CREATE TABLE IF NOT EXISTS songs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        artistName TEXT,
        euroYear INTEGER,
        FOREIGN KEY (euroYear) REFERENCES eurovisions(year) ON DELETE CASCADE
    );
    `;

export const insertSongs = [
    `INSERT INTO songs(name, artistName, euroYear) VALUES ('Espresso Macchiato', 'Tommy Cash', 2025)`,
    `INSERT INTO songs(name, artistName, euroYear) VALUES ('Bara bada bastu', 'KAJ', 2025)`,
    `INSERT INTO songs(name, artistName, euroYear) VALUES ('Wasted Love', 'JJ', 2025)`,
    `INSERT INTO songs(name, artistName, euroYear) VALUES ('The Code', 'Nemo', 2024)`,
    `INSERT INTO songs(name, artistName, euroYear) VALUES ('Rim Tim Tagi Dim', 'Baby Lasagna', 2024)`,
    `INSERT INTO songs(name, artistName, euroYear) VALUES ('La Noia', 'Angelina Mango', 2024)`,
    `INSERT INTO songs(name, artistName, euroYear) VALUES ('Tattoo', 'Loreen', 2023)`,
    `INSERT INTO songs(name, artistName, euroYear) VALUES ('Cha Cha Cha', 'Käärijä', 2023)`,
    `INSERT INTO songs(name, artistName, euroYear) VALUES ('Due Vite', 'Marco Mengoni', 2023)`,

]