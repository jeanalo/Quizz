import { createContext, useState } from "react";

// Segundo paso: definir el tipado del contexto
type UserContextType = {
  emailContext: string;
  setEmailContext: (email: string) => void;
  nameContext: string;
  setNameContext: (name: string) => void;
};

//Primer paso: Crear el contexto
export const UserContext = createContext<UserContextType | null>(null);

// Tercer paso: crear el provider (mensajero), para agrupar cuales paginas o componentes pueden usarlo

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [emailContext, setEmailContext] = useState("");
  const [nameContext, setNameContext] = useState("");
  // Esta linea lo que hace es decir cuales paginas o componentes pueden usar este contexto (children)
  return (
    //value es el paquete al que se puede acceder
    <UserContext.Provider
      value={{ emailContext, setEmailContext, nameContext, setNameContext }}
    >
      {children}
    </UserContext.Provider>
  );
};
