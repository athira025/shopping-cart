
import {
  BrowserRouter,
  Navigate,
  Routes,
  Route
} from "react-router-dom";

import Layout from "./components/Layout/Layout";

import Dashboard from "./pages/Dashboard";
import Cart from "./pages/Cart";
import Favourite from "./pages/Favourite";
import Orders from "./pages/Orders";
import TopDeals from "./pages/TopDeals";
import Checkout from "./pages/Checkout";
import Messages from "./pages/Messages";
import Login from "./pages/Login";
import { isDemoAuthenticated } from "./demoAuth";

import { ThemeProvider as MuiThemeProvider, createTheme } from "@mui/material/styles";
import { ThemeProvider, useThemeContext } from "./context/ThemeContext";

const ProtectedLayout = () => (
  isDemoAuthenticated()
    ? <Layout />
    : <Navigate to="/login" replace />
);

const AppContent = () => {

  const { darkMode } = useThemeContext();

  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: {
        main: "#278638"
      },
      success: {
        main: "#278638"
      },
      background: {
        default: darkMode ? "#121212" : "#f4f6fa",
        paper: darkMode ? "#1e1e1e" : "#ffffff"
      }
    }
  });

  return (
    <MuiThemeProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<ProtectedLayout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/categories" element={<Dashboard />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/favourite" element={<Favourite />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/deals" element={<TopDeals />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/messages" element={<Messages />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MuiThemeProvider>
  );
};

const App = () => (
  <ThemeProvider>
    <AppContent />
  </ThemeProvider>
);

export default App;
