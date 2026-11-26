
import { useState } from "react";

import {
  Box,
  Typography,
  Grid
} from "@mui/material";

import { useOutletContext } from "react-router-dom";
import { useDispatch } from "react-redux";

import productsData from "../data/products";
import Category from "../components/Category/Category";
import ProductCard from "../components/ProductCard/ProductCard";
import { addToCart } from "../redux/cartSlice";

const Dashboard = () => {

  const { search } = useOutletContext();
  const dispatch = useDispatch();
  const [selectedCategory, setSelectedCategory] =
    useState("Fruits");

  const products = productsData;

  const handleAddProductsToCart = productsToAdd => {
    productsToAdd.forEach(product => dispatch(addToCart(product)));
  };

  const filteredProducts = products.filter(product => {

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <Box sx={{ p: 4 }}>

      <Category
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        products={products}
        onAddToCart={handleAddProductsToCart}
      />

      <Typography
        variant="h5"
        fontWeight="bold"
        mb={3}
      >
        Popular Products
      </Typography>

      <Grid container spacing={3}>
        {filteredProducts.map(product => (
          <Grid
            key={product.id}
            size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
          >
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>

      {filteredProducts.length === 0 && (
        <Typography>No products found!</Typography>
      )}

    </Box>
  );
};

export default Dashboard;
