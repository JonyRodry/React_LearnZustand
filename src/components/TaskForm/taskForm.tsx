import React, { useState } from "react";
import { Button, Container, FormControl, Stack, TextField } from '@mui/material';
import { useTaskStore } from "../../store/useTaskStore";
import { isEmpty, isDuplicate, numChar } from "../../utils/validacoes";

export const TaskForm: React.FC = () => {
    const addTask = useTaskStore((state) => state.addTask);
    const tasksList = useTaskStore((state) => state.taskList);
    const [newTask, setNewTask] = useState<string>("");

    const addNewTask = () => {
        //Evitar que adicione uma Task com title vazio
        if (isEmpty(newTask)) {
            alert("Campo vazio");
            return;
        }

        if (numChar(newTask)) {
            alert("Numero de characters inválido");
            setNewTask("");
            return;
        }

        if (isDuplicate(newTask, tasksList)) {
            alert("Já existe uma tarefa com esse nome");
            setNewTask("");
            return;
        }
        addTask(newTask);
        setNewTask("");
    }

    return (
        <Container maxWidth="sm">
            <Stack direction="column" spacing={2}>
                <h1>HELLO! Add new Task</h1>
                <FormControl>
                    <TextField id="outlined-basic" label="Task Name" variant="outlined" value={newTask} placeholder="New task ..." onChange={(e) => setNewTask(e.target.value)} />
                    <Button variant="contained" color="success" onClick={addNewTask}>Add Task</Button>
                </FormControl>
            </Stack>
        </Container>
    );
};