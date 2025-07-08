// src/components/Layout.jsx
import { Outlet, Link } from 'react-router-dom';
import { Menu, Container } from 'semantic-ui-react';

function Layout() {
  return (
    <>
      <Menu inverted>
        <Container>
          <Menu.Item as={Link} to="/">Inicio</Menu.Item>
          <Menu.Item as={Link} to="/productos">Productos</Menu.Item>
        </Container>
      </Menu>

      <Container style={{ marginTop: '2rem' }}>
        <Outlet />
      </Container>
    </>
  );
}

export default Layout;
