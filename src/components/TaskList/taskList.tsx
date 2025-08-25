import React from "react";
import { Button, Checkbox, Container, FormControlLabel, FormGroup, Stack, Typography } from '@mui/material';
import { useTaskStore } from "../../store/useTaskStore";

export const TaskList: React.FC = () => {
    const tasksList = useTaskStore((state) => state.taskList);
    const updateTask = useTaskStore((state) => state.updateCompleted);
    const deleteTask = useTaskStore((state) => state.deleteTask);

    return (
        <Container maxWidth="sm">
            <Stack direction="column" spacing={2}>
                {tasksList.map((t) => (
                    <Stack direction="column" spacing={2}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography
                                sx={{
                                    textDecoration: t.isCompleted ? "line-through" : "none",
                                    opacity: t.isCompleted ? 0.6 : 1
                                }}
                            >
                                {t.title}
                            </Typography>
                            <FormGroup>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={t.isCompleted}
                                            onChange={() => updateTask(t.id)}
                                        />
                                    }
                                    label="Done"
                                />
                            </FormGroup>
                        </Stack>
                        <Stack direction="row" justifyContent="center" alignItems="center">
                            <Button variant="contained" color="error" sx={{ width: "50%" }} onClick={() => deleteTask(t.id)}>Delete</Button>
                        </Stack>
                    </Stack>
                ))}
            </Stack>
        </Container >
    );
};