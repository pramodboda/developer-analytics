import {useEffect, useState} from "react";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Alert from "@mui/material/Alert";

import {arrayMove} from "@dnd-kit/sortable";

import GoalForm from "./GoalForm";
import GoalList from "./GoalList";

import {getGoals, 
  // addGoals, 
  // removeGoal, 
  // updateGoalOrder
} from "../../../services/goalManager/goalService";

import type {Goal} from "../../../types/goal.types";

export default function GoalManagerWidget(){
    const [goals,setGoals]= useState<Goal[]>([])
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // 1. Read saved goals from database
    const fetchGoals = async () => {
        try{
            setError("");
            const data = await getGoals();
            getGoals(data);
        }catch{
            setError("Unable to load goals");
        }finally{
            setLoading(false);
        }
    }

    useEffect(()=>{
        fetchGoals();
    }, []);

    // 2. Add new goal and read updated database list
    const handleAddGoal = async (
      title: string,
      description: string
    ) => {
      try {
        await addGoal({ title, description });
  
        await fetchGoals();
      } catch {
        setError("Unable to add goal");
      }
    };
  
    // 3. Delete goal and refresh list
    const handleDeleteGoal = async (id: string) => {
      try {
        await removeGoal(id);
  
        await fetchGoals();
      } catch {
        setError("Unable to delete goal");
      }
    };
  
    // 4. Drag and drop priority update
    const handleDragEnd = async (event: any) => {
      const { active, over } = event;
  
      if (!over || active.id === over.id) return;
  
      const oldIndex = goals.findIndex(
        (goal) => goal.id === active.id
      );
  
      const newIndex = goals.findIndex(
        (goal) => goal.id === over.id
      );
  
      const previousGoals = goals;
  
      const reorderedGoals = arrayMove(
        goals,
        oldIndex,
        newIndex
      );
  
      setGoals(
        reorderedGoals.map((goal, index) => ({
          ...goal,
          priority: index + 1,
        }))
      );
  
      try {
        await updateGoalOrder(
          reorderedGoals.map((goal) => goal.id)
        );
  
        await fetchGoals();
      } catch {
        setGoals(previousGoals);
        setError("Unable to update priority");
      }
    };
    
    return (
        <Container maxWidth="sm">
          <Box py={5}>
            <Typography variant="h4" fontWeight="bold">
              My Goals
            </Typography>
    
            <Typography color="text.secondary" mb={3}>
              Organize your goals and priorities.
            </Typography>
    
            <GoalForm onAdd={handleAddGoal} />
    
            <Divider sx={{ my: 3 }} />
    
            <Typography variant="h6" mb={2}>
              My Priority List
            </Typography>
    
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}
    
            {loading ? (
              <Typography>Loading goals...</Typography>
            ) : goals.length === 0 ? (
              <Typography color="text.secondary">
                No goals added yet.
              </Typography>
            ) : (
              <GoalList
                goals={goals}
                onDelete={handleDeleteGoal}
                onDragEnd={handleDragEnd}
              />
            )}
          </Box>
        </Container>
      );
}