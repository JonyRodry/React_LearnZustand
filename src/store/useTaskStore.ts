import { create } from 'zustand';

export interface Task {
    id: number
    title: string
    isCompleted: boolean
}

interface TaskState {
    taskList: Task[]
    addTask: (title: string) => void
    deleteTask: (id: number) => void
    updateCompleted: (id: number) => void
}

export const useTaskStore = create<TaskState>((set) => ({
    taskList: [],
    addTask: (title) =>
        set((state) => ({
            taskList: [...state.taskList,
            { id: Date.now(), title, isCompleted: false },
            ],
        })),
    deleteTask: (id) =>
        set((state) => ({
            taskList: state.taskList.filter((task) => task.id !== id),
        })),
    updateCompleted: (id) =>
        set((state) => ({
            taskList: state.taskList.map((task) =>
                task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
            ),
        })),
}))