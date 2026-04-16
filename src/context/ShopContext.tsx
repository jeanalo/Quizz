import { createContext, useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
};

// Segundo paso: definir el tipado del contexto
type ShopContextType = {
  products: Product[];
  setProducts: (product: Product) => void;
};

//Primer paso: Crear el contexto
export const ShopContext = createContext<ShopContextType | null>(null);

export const ShopProvider = ({ children }: { children: React.ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);

  const addProduct = (newProduct: Product) => {
    setProducts([...products, newProduct]);
  };

  // Esta linea lo que hace es decir cuales paginas o componentes pueden usar este contexto (children)
  return (
    //value es el paquete al que se puede acceder
    <ShopContext.Provider value={{ products, addProduct }}>
      {children}
    </ShopContext.Provider>
  );
};
