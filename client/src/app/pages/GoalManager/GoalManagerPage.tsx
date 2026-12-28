import {useEffect, useState} from "react";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Alert from "@mui/material/Alert";

import {arrayMove} from "@dnd-kit/sortable";

import GoalForm from "../../components/GoalManager/GoalForm";
import GoalList from "../../components/GoalManager/GoalList";

import {setGoals, addGoals, removeGoal, updateGoalOrder} from "../../services/goalService";

import {Goal} from "../../types/goal.types";

export default function GoalManagerPage(){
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

    // 2.
    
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