import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Events from './components/Events';
import Tournaments from './components/Tournaments';
import GroupsPage from './components/GroupsPage';
import Members from './components/Members';
import PlayerProfile from './components/PlayerProfile';
import Settings from './components/Settings';
import HelpSupport from './components/HelpSupport';
import AdminPanel from './components/AdminPanel';
import Notifications from './components/Notifications';
function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/events" element={<Events />} />
          <Route path="/tournaments" element={<Tournaments />} />
          <Route path="/groups" element={<GroupsPage />} />
          <Route path="/members" element={<Members />} />
          <Route path="/profile" element={<PlayerProfile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/help" element={<HelpSupport />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/notifications" element={<Notifications />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
export default App;
