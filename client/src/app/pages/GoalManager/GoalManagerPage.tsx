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