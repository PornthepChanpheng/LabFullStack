import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Users   from './pages/Users';
import Groups  from './pages/Groups';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/"        element={<Navigate to="/users" />} />
            <Route path="/users"   element={<Users />} />
            <Route path="/groups"  element={<Groups />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}