import React, { useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { fetchFiles } from './redux/actions';
import FileTable from './components/FileTable';
import FilterForm from './components/FilterForm';

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchFiles());
  }, [dispatch]);

  return (
    <>
      <div 
        style={{ backgroundColor: '#ff5a5f' }} 
        className="text-white py-2 px-4 fw-bold fs-5 mb-3"
      >
        React Test App
      </div>

      <Container fluid className="px-4">
        {/* Componente opcional de filtrado */}
        <FilterForm />
        
        {/* Tabla de archivos */}
        <FileTable />
      </Container>
    </>
  );
};

export default App;