
import { useSelector } from "react-redux";
import { Box, Typography, Grid } from "@mui/material";
import ProductCard from "../components/ProductCard/ProductCard";

const Favourite = () => {

  const favourites = useSelector(
    state => state.cart.favourites
  );

  return (
    <Box p={4}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        My Favourite Products
      </Typography>

      <Grid container spacing={3}>
        {favourites.map(product => (
          <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>

      {favourites.length === 0 && (
        <Typography>No favourite products yet!</Typography>
      )}
    </Box>
  );
};

export default Favourite;
