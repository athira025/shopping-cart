
import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

const SearchBar = ({ search, setSearch }) => {

  return (
    <TextField
      fullWidth
      size="small"
      placeholder="Search your grocery products etc..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      sx={{
        maxWidth: 700,
        bgcolor: "background.default",
        borderRadius: 3,
        "& fieldset": {
          border: "none"
        }
      }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        )
      }}
    />
  );
};

export default SearchBar;
