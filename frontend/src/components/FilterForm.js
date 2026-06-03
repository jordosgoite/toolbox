import React, { useState } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { fetchFiles } from '../redux/actions';

const FilterForm = () => {
  const [search, setSearch] = useState('');
  const dispatch = useDispatch();

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(fetchFiles(search.trim()));
  };

  const handleClear = () => {
    setSearch('');
    dispatch(fetchFiles());
  };

  return (
    <Form onSubmit={handleSearch} className="mb-4">
      <Row className="align-items-center">
        <Col xs={12} sm={6} md={4}>
          <Form.Control
            type="text"
            placeholder="Ej: test6.csv"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>
        <Col xs={12} sm={6} md={4} className="mt-2 mt-sm-0">
          <Button type="submit" variant="primary" className="me-2">Buscar</Button>
          <Button type="button" variant="secondary" onClick={handleClear}>Limpiar</Button>
        </Col>
      </Row>
    </Form>
  );
};

export default FilterForm;