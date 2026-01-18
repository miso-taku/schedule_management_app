import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TaskProvider } from './contexts/TaskContext';
import Layout from './components/layout/Layout';
import TaskListPage from './pages/TaskListPage';
import CompletedTaskPage from './pages/CompletedTaskPage';
import ReportPage from './pages/ReportPage';

function App() {
  return (
    <BrowserRouter>
      <TaskProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<TaskListPage />} />
            <Route path="/completed" element={<CompletedTaskPage />} />
            <Route path="/report" element={<ReportPage />} />
          </Routes>
        </Layout>
      </TaskProvider>
    </BrowserRouter>
  );
}

export default App;
