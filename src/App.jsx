import React from "react";
import ProductCard from "./ProductCard";
import mouseImage from "./Looking for a gaming mouse that won't disturb your….jpg";
import keyboardImage from "./Are you looking for a keyboard that becomes your….jpg";
import monitorImage from "./Refurbished_ Dell S3422DWG 34_ WQHD Curved Gaming Monitor 3440 x 1440 144Hz - Manufacturer Refurbished.jpg";

function App() {
return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
    <ProductCard
        name="Wireless Mouse"
        price={799}
        image={mouseImage}
        inStock={true}
        available={10}
    />

    <ProductCard
        name="Mechanical Keyboard"
        price={2499}
        image={keyboardImage}
        inStock={false}
        available={10}
    />
    <ProductCard
        name="Monitor"
        price={12799}
        image={monitorImage}
        inStock={true}
        available={10}
    />
    <ProductCard
        name="Mountain Bicycle"
        price={15999}
        image="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500"
        inStock={true}
        available={5}
    />
    <ProductCard
        name="Fidget Spinner"
        price={299}
        image="https://images.unsplash.com/photo-1611537929113-65f91fbe5a63?w=500"
        inStock={true}
        available={25}
    />
    </div>
);
}

export default App;