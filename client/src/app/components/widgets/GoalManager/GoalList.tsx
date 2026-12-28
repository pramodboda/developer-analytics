import {
    DndContext,
    closestCenter,
} from "@dnd-kit/core";

import {
    SortableContext,
    useSortable,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";


import {
    Delete,
    DragIndicator,
} from "@mui/icons-material";

import type { Goal } from "../../../types/goal.types";

interface Props {
    goals: Goal[];
    onDelete: (id: string) => void;
    onDragEnd: (event: any) => void;
}

function SortableGoal({
    goal,
    onDelete,
}: {
    goal: Goal;
    onDelete: (id: string) => void;
}) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id: goal.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <Card
            ref={setNodeRef}
            style={style}
            sx={{ mb: 2 }}
        >
            <CardContent
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                }}
            >
                <IconButton {...attributes} {...listeners}>
                    <DragIndicator />
                </IconButton>

                <Box flex={1}>
                    <Typography fontWeight="bold">
                        {goal.title}
                    </Typography>

                    <Typography color="text.secondary">
                        {goal.description}
                    </Typography>

                    <Typography variant="caption">
                        Priority: {goal.priority}
                    </Typography>
                </Box>

                <IconButton
                    color="error"
                    onClick={() => onDelete(goal.id)}
                >
                    <Delete />
                </IconButton>
            </CardContent>
        </Card>
    );
}

export default function GoalList({
    goals,
    onDelete,
    onDragEnd,
}: Props) {
    return (
        <DndContext
            collisionDetection={closestCenter}
            onDragEnd={onDragEnd}
        >
            <SortableContext
                items={goals.map((goal) => goal.id)}
                strategy={verticalListSortingStrategy}
            >
                {goals.map((goal) => (
                    <SortableGoal
                        key={goal.id}
                        goal={goal}
                        onDelete={onDelete}
                    />
                ))}
            </SortableContext>
        </DndContext>
    );
}