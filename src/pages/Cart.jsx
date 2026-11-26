
import { useSelector, useDispatch } from "react-redux";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  CardMedia,
  IconButton
} from "@mui/material";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from "../redux/cartSlice";

import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { useNavigate } from "react-router-dom";


const Cart = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector(state => state.cart.items);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <Box p={4}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        My Shopping Cart
      </Typography>

      {items.length === 0 ? (
        <Typography>Your cart is empty!</Typography>
      ) : (
        <>
          {items.map(item => (
            <Card
              key={item.id}
              sx={{ display: "flex", mb: 2, p: 2 }}
            >
              <CardMedia
                component="img"
                image={item.image}
                sx={{ width: 110, height: 110, objectFit: "cover" }}
              />

              <CardContent sx={{ flex: 1 }}>
                <Typography variant="h6">
                  {item.name}
                </Typography>

                <Typography>
                  AED {item.price}
                </Typography>

                <Box display="flex" alignItems="center" gap={2} mt={1}>
                  <Button
                    onClick={() => dispatch(decreaseQuantity(item.id))}
                  >
                    -
                  </Button>

                  {item.quantity}

                  <Button
                    onClick={() => dispatch(increaseQuantity(item.id))}
                  >
                    +
                  </Button>

                  <IconButton
                    color="error"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    <DeleteOutlineIcon />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          ))}

          <Typography variant="h5" fontWeight="bold" mt={3}>
            Total: AED {total.toFixed(2)}
          </Typography>

          <Button
            variant="contained"
            color="success"
            sx={{ mt: 2 }}
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </Button>
        </>
      )}
    </Box>
  );
};

export default Cart;
