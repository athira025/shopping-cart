
import { Box } from "@mui/material";
import TopBar from "../TopBar/TopBar";

const Header = ({ search, setSearch, children }) => {
  return (
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <TopBar
        search={search}
        setSearch={setSearch}
      />

      {children}
    </Box>
  );
};

export default Header;
