import { useState } from "react";
import {
  Box,
  TextField,
  Button,
} from "@mui/material";

interface Props {
  onAdd: (title: string, description: string) => Promise<void>;
}

export default function GoalForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async () => {
    if (!title.trim()) return;

    await onAdd(title, description);

    setTitle("");
    setDescription("");
  };

  return (
    <Box display="flex" flexDirection="column" gap={2}>
      <TextField
        label="Goal title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        fullWidth
      />

      <TextField
        label="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        multiline
        rows={2}
        fullWidth
      />

      <Button
        variant="contained"
        onClick={handleSubmit}
        disabled={!title.trim()}
      >
        Add Goal
      </Button>
    </Box>
  );
}