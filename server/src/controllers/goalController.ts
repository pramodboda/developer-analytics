import { Request, Response } from "express";
import { supabase } from "../config/supabase";


// GET - all Goals
export const getGoals = async (req: Request, res: Response) => {
    try {
        const { data, error } = await supabase.from("goals").select("*").order("priority", { ascending: true });

        if (error) throw errorl

        res.status(200).json({ success: true, data, });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch goals",
        });
    }
};

// Insert - Goal
export const createGoal = async(req:Request, res:Response)=>{

}

