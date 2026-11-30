
import styled from "@emotion/styled";
import { Outlet } from "react-router";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const Contenedor = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${p => p.theme.colors.fondo};
  color: ${p => p.theme.colors.texto};

  @media (max-width: 700px) {
    flex-direction: column;
  }
`;

// Zona derecha del layout
const ZonaPrincipal = styled.div`
  flex: 1;
  min-width: 0;
`;

const Contenido = styled.main`
  padding: 20px;
`;

function Layout() {
  return (
    <Contenedor>
      <Sidebar />

      <ZonaPrincipal>
        <Navbar />

        <Contenido>
          <Outlet />
        </Contenido>
      </ZonaPrincipal>
    </Contenedor>
  );
}

export default Layout;
