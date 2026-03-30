import express from "express";
import * as euroController from "../controllers/euro-controller.js";
import * as songController from "../controllers/song-controller.js"

const router = express.Router();

//eurovisions
router.get('/', euroController.getAllEurovisions);
router.get('/:year', euroController.getEurovisionByYear)
router.post('/', euroController.postEurovision);
router.delete('/:year', euroController.deleteEuroByYear);
router.put('/:year', euroController.editEurovisionByYear);

//songs
router.get('/:year/songs', songController.getSongsForEurovision)
router.post('/:year/songs', songController.postSong);
router.delete('/:year/songs/:id', songController.deleteSong);
router.put('/:year/songs/:id', songController.editSong)

export default router;