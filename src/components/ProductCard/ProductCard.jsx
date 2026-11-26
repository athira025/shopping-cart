
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  IconButton,
  Box
} from "@mui/material";

import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

import { useDispatch, useSelector } from "react-redux";

import {
  addToCart,
  toggleFavourite
} from "../../redux/cartSlice";

const ProductCard = ({ product }) => {

  const dispatch = useDispatch();

  const favourites = useSelector(
    state => state.cart.favourites
  );

  const isFavourite = favourites.some(
    item => item.id === product.id
  );

  return (
    <Card
      sx={{
        borderRadius: 4,
        p: 1.5,
        height: "100%",
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
        "&:hover": {
          boxShadow: 3
        }
      }}
    >
      <CardMedia
        component="img"
        image={product.image}
        alt={product.name}
        sx={{
          height: 165,
          objectFit: "cover",
          borderRadius: 2
        }}
      />

      <CardContent>
        <Box display="flex" justifyContent="space-between">
          <Typography variant="h6">
            {product.name}
          </Typography>

          <IconButton
            onClick={() => dispatch(toggleFavourite(product))}
            color={isFavourite ? "error" : "default"}
          >
            {isFavourite
              ? <FavoriteIcon />
              : <FavoriteBorderIcon />
            }
          </IconButton>
        </Box>

        <Typography color="text.secondary">
          ⭐ {product.rating}
        </Typography>

        <Typography
          variant="h6"
          fontWeight="bold"
          color="success.main"
          mt={1}
        >
          AED {product.price}
        </Typography>

        <Button
          variant="contained"
          color="success"
          fullWidth
          sx={{ mt: 2 }}
          onClick={() => dispatch(addToCart(product))}
        >
          Add to Cart
        </Button>

      </CardContent>
    </Card>
  );
};

export default ProductCard;
