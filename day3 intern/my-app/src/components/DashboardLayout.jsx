import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

function DashboardLayout() {
  return (
    <div>
      <header>
        <h2>Student workspace</h2>
        </header>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;