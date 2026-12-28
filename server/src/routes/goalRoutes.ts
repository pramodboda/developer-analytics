import {Router} from "express";

import {getGoals, createGoal,deleteGoal, reorderGoals, } from "../controllers/goalController";

const router = Router();

router.get("/get_all_goals", getGoals);
router.post("/insert_goal", createGoal);
router.patch("/reorder", reorderGoals);
router.delete("/:id", deleteGoal);

export default router;