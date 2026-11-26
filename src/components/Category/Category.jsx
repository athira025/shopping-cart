
import { Box, Chip, IconButton, Typography } from "@mui/material";
import AddShoppingCartOutlinedIcon from "@mui/icons-material/AddShoppingCartOutlined";

const categories = [
  "Fruits",
  "Bread",
  "Vegetable",
  "Fish",
  "Meat",
  "Drinks",
  "Sea Food",
  "Ice cream",
  "Juice",
  "Jam"
];

const Category = ({
  selectedCategory,
  setSelectedCategory,
  products,
  onAddToCart
}) => {

  return (
    <Box sx={{ mb: 5 }}>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Categories
      </Typography>

      <Box
        sx={{
          display: "flex",
          gap: 1.5,
          flexWrap: "wrap",
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
          p: 2
        }}
      >
        {[...categories, "All"].map(category => {
          const categoryProducts = category === "All"
            ? products
            : products.filter(product => product.category === category);

          return (
            <Box
              key={category}
              sx={{ display: "flex", alignItems: "center" }}
            >
              <Chip
                label={category}
                clickable
                onClick={() => setSelectedCategory(category)}
                color={
                  selectedCategory === category
                    ? "success"
                    : "default"
                }
                sx={{
                  fontSize: 15,
                  height: 42,
                  px: 1
                }}
              />
              <IconButton
                aria-label={`Add all ${category} products to cart`}
                disabled={categoryProducts.length === 0}
                onClick={() => onAddToCart(categoryProducts)}
                size="small"
              >
                <AddShoppingCartOutlinedIcon fontSize="small" />
              </IconButton>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default Category;
