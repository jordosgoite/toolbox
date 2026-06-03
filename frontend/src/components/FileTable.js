import React from 'react';
import { Table, Spinner, Alert } from 'react-bootstrap';
import { useSelector } from 'react-redux';

const FileTable = () => {
  const { data, loading, error } = useSelector((state) => state);

  if (loading) {
    return (
      <div className="d-flex justify-content-center my-5">
        <Spinner animation="border" variant="danger" />
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger" className="mt-3">Error al cargar los datos: {error}</Alert>;
  }

  const rows = [];
  data.forEach((fileGroup) => {
    fileGroup.lines.forEach((line, index) => {
      rows.push({
        id: `${fileGroup.file}-${index}`,
        file: fileGroup.file,
        text: line.text,
        number: line.number,
        hex: line.hex
      });
    });
  });

  return (
    // Quitamos 'striped' y 'hover' si queremos máxima fidelidad al wireframe liso, u opcionalmente lo dejas. 
    // Lo clave es usar bordes simples.
    <Table bordered responsive className="mt-2">
      <thead>
        <tr style={{ borderBottom: '2px solid #333' }}>
          <th className="fw-bold">File Name</th>
          <th className="fw-bold">Text</th>
          <th className="fw-bold">Number</th>
          <th className="fw-bold">Hex</th>
        </tr>
      </thead>
      <tbody>
        {rows.length > 0 ? (
          rows.map((row) => (
            <tr key={row.id}>
              <td>{row.file}</td>
              <td>{row.text}</td>
              <td>{row.number}</td>
              <td>{row.hex}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="4" className="text-center text-muted py-4">
              No se encontraron registros válidos.
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default FileTable;