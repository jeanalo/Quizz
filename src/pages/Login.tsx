import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";

export const Login = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const { setEmailContext } = useContext(UserContext);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailContext(email);
    navigate("/home");
  };

  return (
    <form>
      <input onChange={(e) => setEmail(e.target.value)} placeholder="Correo" />
      <input
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Contrasena"
      />
      <button value={password} onClick={(e) => handleSubmit(e)}>
        Enviar
      </button>
    </form>

    ////FALTA EL BOTOON Y EL RESTO DE COSAS QUE ESTAN EN LA FOTO
  );
};
