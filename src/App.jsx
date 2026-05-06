import { Routes, Route } from 'react-router-dom';
import Login from './pages/auth/Login.jsx';
import Register from './pages/auth/Register.jsx';
import TaskDashboard from './pages/tasks/TaskDashboard.jsx';
import Protected from './pages/common/Protected.jsx';
import GuestRoute from './pages/common/GuestRoute.jsx';
import NotFound from './pages/common/NotFound.jsx';

function App() {
    return (
        <Routes>
            {/* Guest routes — redirect to /tasks if already logged in */}
            <Route element={<GuestRoute />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
            </Route>

            {/* Protected routes — redirect to /login if not authenticated */}
            <Route element={<Protected />}>
                <Route path="/" element={<TaskDashboard />} />
                <Route path="/tasks" element={<TaskDashboard />} />
            </Route>

            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default App;
