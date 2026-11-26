
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import { useState } from "react";

import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";

const Layout = () => {

  const [search, setSearch] = useState("");

  return (
    <Box sx={{
      display: "flex",
      minHeight: "100vh",
      bgcolor: "background.default"
    }}>

      <Sidebar />

      <Header
        search={search}
        setSearch={setSearch}
      >
        <Outlet context={{ search }} />
      </Header>

    </Box>
  );
};

export default Layout;
