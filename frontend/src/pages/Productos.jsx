import React, { useEffect, useState } from 'react';
import { Table, Container, Header, Loader, Message } from 'semantic-ui-react';
import axios from 'axios';

function Productos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchProductos() {
      try {
        const res = await axios.get('/api/productos');
        setProductos(res.data);
      } catch (err) {
        console.error(err);
        setError('No se pudo cargar la lista de productos.');
      } finally {
        setCargando(false);
      }
    }

    fetchProductos();
  }, []);

  return (
    <Container style={{ marginTop: '2em' }}>
      <Header as="h2" dividing>Lista de Productos</Header>

      {cargando && <Loader active inline="centered" content="Cargando productos..." />}
      {error && <Message negative>{error}</Message>}

      {!cargando && productos.length === 0 && (
        <Message info>No hay productos registrados.</Message>
      )}

      {!cargando && productos.length > 0 && (
        <Table celled striped>
          <Table.Header>
            <Table.Row>
              <Table.HeaderCell>Nombre</Table.HeaderCell>
              <Table.HeaderCell>Descripción</Table.HeaderCell>
              <Table.HeaderCell>Precio</Table.HeaderCell>
              <Table.HeaderCell>Stock</Table.HeaderCell>
              <Table.HeaderCell>Categoría</Table.HeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {productos.map(p => (
              <Table.Row key={p.id}>
                <Table.Cell>{p.nombre}</Table.Cell>
                <Table.Cell>{p.descripcion}</Table.Cell>
                <Table.Cell>${parseFloat(p.precio).toLocaleString()}</Table.Cell>
                <Table.Cell>{p.stock}</Table.Cell>
                <Table.Cell>{p.categoria_nombre || 'Sin categoría'}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      )}
    </Container>
  );
}

export default Productos;
