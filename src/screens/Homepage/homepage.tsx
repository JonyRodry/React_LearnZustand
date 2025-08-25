import { TaskForm } from "../../components/TaskForm/taskForm"
import { TaskList } from "../../components/TaskList/taskList";

export const Homepage: React.FC = () => {
    return (
        <>
            <TaskForm />
            <TaskList />
        </>
    );
};