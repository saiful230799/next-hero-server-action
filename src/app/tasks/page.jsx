import AddTask from '@/components/AddTask';
import TasksCard from '@/components/TasksCard';
import { createATask } from '@/lib/actions';
import { getTasks } from '@/lib/tasks';
import Link from 'next/link';


const TasksPage = async() => {
    const tasks = await getTasks();
    return (
        <div>
            <h2>Tasks {tasks.length}</h2>
            <AddTask createATask= {createATask}></AddTask>
            <Link href="/tasks/new">
            <button variant="secondary">Add Task</button>
            </Link>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-8">
                {
                    tasks.map(task => <TasksCard key={task.id} tasks={task}/>)
                }
            </div>
        </div>
    );
};

export default TasksPage;