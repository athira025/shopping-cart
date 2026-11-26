
import {
  AppBar,
  Toolbar,
  IconButton,
  Badge,
  Avatar,
  Button
} from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useThemeContext } from "../../context/ThemeContext";
import { setDemoAuthenticated } from "../../demoAuth";

import SearchBar from "../SearchBar/SearchBar";

const TopBar = ({ search, setSearch }) => {

  const navigate = useNavigate();

  const { darkMode, toggleTheme } = useThemeContext();

  const items = useSelector(state => state.cart.items);

  const cartCount = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        borderBottom: "1px solid",
        borderColor: "divider"
      }}
    >
      <Toolbar sx={{ justifyContent: "flex-end", gap: 3 }}>

        {/* Search Bar */}
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        {/* Shopping Cart */}
        <IconButton onClick={() => navigate("/cart")}>
          <Badge badgeContent={cartCount} color="success">
            <ShoppingCartOutlinedIcon />
          </Badge>
        </IconButton>

        {/* Theme Toggle */}
        <Button onClick={toggleTheme}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </Button>

        {/* Profile Avatar */}
        <IconButton
          aria-label="Sign out"
          onClick={() => {
            try {
              setDemoAuthenticated(false);
              navigate("/login", { replace: true });
            } catch (error) {
              console.error("Unable to end demo login session.", error);
            }
          }}
        >
          <Avatar sx={{ bgcolor: "#bdbdbd" }}>
            S
          </Avatar>
        </IconButton>

      </Toolbar>
    </AppBar>
  );
};

export default TopBar;
