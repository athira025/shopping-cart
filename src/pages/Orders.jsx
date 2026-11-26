import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Typography
} from "@mui/material";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Orders = () => {
  const orders = useSelector(state => state.cart.orders);
  const navigate = useNavigate();

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        My Orders
      </Typography>

      {orders.length === 0 ? (
        <Box>
          <Typography mb={2}>You haven’t placed any orders yet.</Typography>
          <Button variant="contained" onClick={() => navigate("/")}>
            Start shopping
          </Button>
        </Box>
      ) : (
        orders.map(order => (
          <Card key={order.id} sx={{ mb: 2 }}>
            <CardContent>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 2,
                  mb: 1
                }}
              >
                <Typography variant="h6">
                  Order {order.id}
                </Typography>
                <Chip label="Placed" color="success" size="small" />
              </Box>

              <Typography color="text.secondary" mb={2}>
                {new Date(order.placedAt).toLocaleString()}
              </Typography>

              {order.items.map(item => (
                <Typography key={item.id} sx={{ mb: 0.5 }}>
                  {item.quantity} × {item.name} — AED{" "}
                  {(item.price * item.quantity).toFixed(2)}
                </Typography>
              ))}

              <Typography variant="subtitle1" fontWeight="bold" mt={2}>
                Total: AED {order.total.toFixed(2)}
              </Typography>
            </CardContent>
          </Card>
        ))
      )}
    </Box>
  );
};

export default Orders;
