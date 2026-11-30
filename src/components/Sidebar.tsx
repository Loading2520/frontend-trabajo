
import { useContext } from "react";
import styled from "@emotion/styled";
import { NavLink } from "react-router";
import { AuthContext } from "../context/AuthContext";

// Menú lateral
const Menu = styled.aside`
  width: 200px;
  padding: 20px;
  background: ${p => p.theme.colors.tarjeta};
  border-right: 1px solid ${p => p.theme.colors.borde};

  h2 {
    color: ${p => p.theme.colors.naranja};
  }
`;

// Enlaces del menú
const Enlace = styled(NavLink)`
  display: block;
  padding: 12px;
  margin-bottom: 10px;
  color: ${p => p.theme.colors.texto};
  text-decoration: none;
  border-radius: 5px;

  &:hover,
  &.active {
    background: ${p => p.theme.colors.naranja};
    color: #111111;
  }
`;

function Sidebar() {
  const auth = useContext(AuthContext);

  return (
    <Menu>
      <h2>GRIDLINE</h2>

      <nav>
        <Enlace to="/coches">Coches</Enlace>

        {auth?.usuario?.rol === "admin" && (
          <>
            <Enlace to="/coches/nuevo">Crear coche</Enlace>
            <Enlace to="/usuarios">Usuarios</Enlace>
          </>
        )}
      </nav>
    </Menu>
  );
}

export default Sidebar;
