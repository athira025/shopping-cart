
import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import CategoryIcon from "@mui/icons-material/Category";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import MessageIcon from "@mui/icons-material/Message";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";

import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: <DashboardIcon /> },
  { name: "Categories", path: "/categories", icon: <CategoryIcon /> },
  { name: "Favourite", path: "/favourite", icon: <FavoriteBorderIcon /> },
  { name: "Orders", path: "/orders", icon: <ReceiptLongIcon /> },
  { name: "Messages", path: "/messages", icon: <MessageIcon /> },
  { name: "Top Deals", path: "/deals", icon: <LocalOfferIcon /> }
];

const Sidebar = () => {

  return (
    <Box
      sx={{
        width: 280,
        minWidth: 280,
        bgcolor: "background.paper",
        minHeight: "100vh",
        p: 2
      }}
    >
      <Typography
        variant="h5"
        fontWeight="bold"
        sx={{ my: 4, color: "text.primary" }}
      >
        Shopping Cart
      </Typography>

      <List>
        {menuItems.map(item => (
          <ListItemButton
            key={item.name}
            component={NavLink}
            to={item.path}
            sx={{
              borderRadius: 2,
              mb: 1,
              color: "text.primary",
              "&.active": {
                bgcolor: "action.selected",
                color: "success.main"
              }
            }}
          >
            <ListItemIcon>
              {item.icon}
            </ListItemIcon>

            <ListItemText primary={item.name} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
};

export default Sidebar;
