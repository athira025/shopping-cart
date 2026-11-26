import { Alert, Box, Grid, Typography } from "@mui/material";

import productsData from "../data/products";
import ProductCard from "../components/ProductCard/ProductCard";

const topRatedProducts = [...productsData].sort(
  (first, second) => second.rating - first.rating
);

const TopDeals = () => (
  <Box sx={{ p: 4 }}>
    <Typography variant="h5" fontWeight="bold" mb={2}>
      Top Deals
    </Typography>

    <Alert severity="info" sx={{ mb: 3 }}>
      Top-rated products are shown below. New offers arrive every Friday;
      prices shown are current product prices.
    </Alert>

    <Grid container spacing={3}>
      {topRatedProducts.map(product => (
        <Grid
          key={product.id}
          size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
        >
          <ProductCard product={product} />
        </Grid>
      ))}
    </Grid>
  </Box>
);

export default TopDeals;
