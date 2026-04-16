import { data } from "../mock/data";
import { ShopContext } from "../context/ShopContext";
import { useContext } from "react";

export const Shop = () => {
  const { addToCart } = useContext(ShopContext);
  return (
    <>
      <h1>Shop</h1>

      {data.map((product) => (
        <>
          <h1>{product.id}</h1>
          <h1>{product.name}</h1>
          <h1>{product.price}</h1>
        </>
      ))}
    </>
  );
};
