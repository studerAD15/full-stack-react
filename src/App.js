import React from "react";
import ProductCard from "./ProductCard";

function App() {
return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
    <ProductCard
        name="Wireless Mouse"
        price={799}
        image="https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"
        inStock={true}
    />

    <ProductCard
        name="Mechanical Keyboard"
        price={2499}
        image="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"
        inStock={false}
    />
    <ProductCard
        name="Monitor"
        price={12799}
        image="https://m.media-amazon.com/images/I/81Zpm+JvTyL._SX679_.jpg"
        inStock={true}
    />
    <ProductCard
  name="Fidget Spinner"
  price={299}
  image="https://m.media-amazon.com/images/I/61U8+Ee2-cL._AC_UL960_FMwebp_QL65_.jpg"
  inStock={true}
  available={25}
/>

    <ProductCard
        name="Mountain Bicycle"
        price={15999}
        image="https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=500"
        inStock={true}
        available={5}
    />

    </div>
);
}

export default App;