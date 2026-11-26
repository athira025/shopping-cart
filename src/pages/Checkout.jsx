import {
  Box,
  Button,
  Card,
  CardContent,
  Typography
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { placeOrder } from "../redux/cartSlice";

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(state => state.cart.items);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = () => {
    dispatch(placeOrder({
      id: `ORD-${Date.now()}`,
      placedAt: new Date().toISOString()
    }));
    navigate("/orders");
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Checkout
      </Typography>

      {items.length === 0 ? (
        <Box>
          <Typography mb={2}>Your cart is empty.</Typography>
          <Button variant="contained" onClick={() => navigate("/")}>
            Continue shopping
          </Button>
        </Box>
      ) : (
        <Card sx={{ maxWidth: 700 }}>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Order summary
            </Typography>

            {items.map(item => (
              <Typography key={item.id} sx={{ mb: 1 }}>
                {item.quantity} × {item.name} — AED{" "}
                {(item.price * item.quantity).toFixed(2)}
              </Typography>
            ))}

            <Typography variant="h6" fontWeight="bold" mt={3}>
              Total: AED {total.toFixed(2)}
            </Typography>

            <Button
              variant="contained"
              color="success"
              sx={{ mt: 2 }}
              onClick={handlePlaceOrder}
            >
              Place order
            </Button>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default Checkout;
