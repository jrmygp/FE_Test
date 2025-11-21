import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "@/components/Layout/Layout";
import LoginPage from "@/pages/login";
import DashboardPage from "./pages/dashboard";
import LaporanLalinPage from "./pages/laporan-lalin";
import UserAccessGuard from "./components/UserAccessGuard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route
          path="/*"
          element={
            <Layout>
              <UserAccessGuard>
                <Routes>
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/laporan-lalin" element={<LaporanLalinPage />} />
                </Routes>
              </UserAccessGuard>
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
