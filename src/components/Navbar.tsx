
import { useState, useContext } from "react";
import styled from "@emotion/styled";
import { AuthContext } from "../context/AuthContext";

// Barra superior
const Barra = styled.header`
  background: ${p => p.theme.colors.tarjeta};
  border-bottom: 1px solid ${p => p.theme.colors.borde};
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

// Contenedor del usuario
const UsuarioMenu = styled.div`
  position: relative;
`;

// Avatar circular
const Avatar = styled.button`
  background: ${p => p.theme.colors.naranja};
  color: #111111;
  border: none;
  border-radius: 50%;
  width: 42px;
  height: 42px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
`;

// Menú desplegable
const Desplegable = styled.div`
  position: absolute;
  top: 50px;
  right: 0;
  width: 190px;
  padding: 15px;
  background: ${p => p.theme.colors.tarjeta};
  border: 1px solid ${p => p.theme.colors.borde};
  border-radius: ${p => p.theme.radius.grande};
  z-index: 10;

  button {
    display: block;
    margin-top: 10px;
    cursor: pointer;
  }
`;

function Navbar() {
  const auth = useContext(AuthContext);

  const [mostrarMenu, setMostrarMenu] = useState(false);
  const [mostrarPerfil, setMostrarPerfil] = useState(false);

  const usuario = auth?.usuario;

  return (
    <Barra>
      <strong>Panel de Gridline</strong>

      <UsuarioMenu>
        <Avatar onClick={() => setMostrarMenu(!mostrarMenu)}>
          {usuario?.nombre?.charAt(0).toUpperCase() || "U"}
        </Avatar>

        {mostrarMenu && (
          <Desplegable>
            <strong>{usuario?.nombre}</strong>

            <button onClick={() => setMostrarPerfil(!mostrarPerfil)}>
              Mi perfil
            </button>

            {mostrarPerfil && (
              <>
                <p>{usuario?.email}</p>
                <p>Rol: {usuario?.rol}</p>
              </>
            )}

            <button onClick={() => auth?.cerrarSesion()}>
              Cerrar sesión
            </button>
          </Desplegable>
        )}
      </UsuarioMenu>
    </Barra>
  );
}

export default Navbar;
