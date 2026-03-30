import express from 'express';
import cors from 'cors';
import euroRouter from "./routers/euro-router.js";
import winnerRouter from "./routers/winner-router.js"

const app = express();

const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use("/eurovisions", euroRouter);
app.use("/winners", winnerRouter);

app.use(function (err, req, res, next){
    res.status(err.status || 500).json({ message : err.message || 'Something went wrong!'});
});

try {
    app.listen(port, () => {
        console.log(`✅ Server listening on http://localhost:${port}`);
    });
} catch (e) {
    console.error("❌ Failed to start server", e);
}
