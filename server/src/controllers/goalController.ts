import { Request, Response } from "express";
import { supabase } from "../config/supabase";


// ----------------------------------------------
// GET - Fetch all Goals
// ----------------------------------------------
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

// ----------------------------------------------
// POST/ INSERT - Insert a Goal
// ----------------------------------------------
export const createGoal = async (req: Request, res: Response) => {
    try {
        const { title, description } = req.body;

        if (!title?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Goal title is required",
            });
        }

        const { data: existingGoals, error: fetchError } = await supabase.from("goals").select("priority").order("priority", { ascending: false }).limit(1);

        if (fetchError) throw fetchError;

        const nextPriority = (existingGoal?.[0]?.priority ?? 0) + 1;

        const { data, error } = await supabase.from("goals").insert({
            title: title.trim(),
            description: description()?.trim() || null,
            priority: nextPriority,
        }).
            select().single();

        if (error) throw error;

        res.status(201).json({
            success: true,
            message: "Goal created successfully",
            data,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create goal",
        });
    }
};

// ----------------------------------------------
// DELETE — Delete a goal
// ----------------------------------------------
export const deleteGoal = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const { error } = await supabase.from("goals").delete().eq("id", id);

        if (error) throw error;

        res.status(200).json({
            success: true,
            message: "Goal delete successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete goal"
        });
    }
};

// ----------------------------------------------
// PATCH — Update drag-and-drop priorities
// ----------------------------------------------
export const reorderGoals = async (
    req: Request,
    res: Response
  ) => {
    try {
      const { orderedIds } = req.body;
  
      if (
        !Array.isArray(orderedIds) ||
        !orderedIds.every((id) => typeof id === "string") ||
        new Set(orderedIds).size !== orderedIds.length
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid goal order",
        });
      }
  
      const { data: goals, error: fetchError } = await supabase
        .from("goals")
        .select("id");
  
      if (fetchError) throw fetchError;
  
      const currentIds = new Set(goals.map((goal) => goal.id));
  
      if (
        orderedIds.length !== currentIds.size ||
        orderedIds.some((id: string) => !currentIds.has(id))
      ) {
        return res.status(400).json({
          success: false,
          message: "Goal list has changed. Refresh and try again.",
        });
      }
  
      for (const [index, id] of orderedIds.entries()) {
        const { error } = await supabase
          .from("goals")
          .update({ priority: index + 1 })
          .eq("id", id);
  
        if (error) throw error;
      }
  
      res.status(200).json({
        success: true,
        message: "Priority updated successfully",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to update priorities",
      });
    }
  };
