import { useTasks } from '../hooks/useTasks';
import CompletedTaskList from '../components/task/CompletedTaskList';

const CompletedTaskPage = () => {
  const { completedTasks, isLoading } = useTasks();

  return <CompletedTaskList tasks={completedTasks} isLoading={isLoading} />;
};

export default CompletedTaskPage;
