import type { Task } from "../store/useTaskStore";

export const isEmpty = (char: string): boolean => 
    !char.trim();

export const numChar = (char: string): boolean => 
    char.length < 3 || char.length > 100;

export const isDuplicate = (char: string, taskList: Task[] ): boolean =>
    taskList.some(t => t.title === char)
