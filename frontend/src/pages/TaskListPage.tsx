import { useTasks } from '../hooks/useTasks';
import TaskList from '../components/task/TaskList';

const TaskListPage = () => {
  const { incompleteTasks, isLoading } = useTasks();

  return <TaskList tasks={incompleteTasks} isLoading={isLoading} />;
};

export default TaskListPage;
