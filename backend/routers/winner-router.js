import express from "express";
import * as winnerController from "../controllers/winner-controller.js";


const router = express.Router();

router.get('/', winnerController.getAllWinners);
router.get('/:year', winnerController.getWinnerByYear);
router.post('/', winnerController.postWinner);
router.delete('/:year', winnerController.deleteWinner);
router.put('/:year', winnerController.editWinnerByYear)

export default router;
