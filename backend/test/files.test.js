const chai = require('chai');
const { expect } = chai;
const { parseCSV } = require('../src/utils/csv.parser');

describe('CSV Parser Utility Unit Tests', () => {
  
  it('Debe parsear correctamente una línea de CSV bien formateada', () => {
    const mockCsv = "file,text,number,hex\ntest6.csv,KLwjTK,12345,9551df8c9ba04db65a8c25d0e768bfa5";
    const result = parseCSV(mockCsv);

    expect(result).to.be.an('array').with.lengthOf(1);
    expect(result[0]).to.have.all.keys('text', 'number', 'hex');
    expect(result[0].text).to.equal('KLwjTK');
    expect(result[0].number).to.equal(12345);
    expect(result[0].hex).to.equal('9551df8c9ba04db65a8c25d0e768bfa5');
  });

  it('Debe descartar las líneas que contengan campos vacíos o valores no numéricos', () => {
    const mockCsv = "file,text,number,hex\n" +
                    "test6.csv,TextoValido,null,9551df8c9ba04db65a8c25d0e768bfa5\n" + // número inválido ("null" string)
                    "test6.csv,Texto, ,9551df8c9ba04db65a8c25d0e768bfa5\n" +          // número vacío
                    "test6.csv,,456,9551df8c9ba04db65a8c25d0e768bfa5";               // texto vacío
    
    const result = parseCSV(mockCsv);
    expect(result).to.be.an('array').that.is.empty;
  });

  it('Debe ignorar líneas con cantidad insuficiente de columnas', () => {
    const mockCsv = "file,text,number,hex\ntest6.csv,FaltaHex,789";
    const result = parseCSV(mockCsv);
    expect(result).to.be.an('array').that.is.empty;
  });

  it('Debe manejar correctamente un archivo que solo contiene la cabecera', () => {
    const mockCsv = "file,text,number,hex\n";
    const result = parseCSV(mockCsv);
    expect(result).to.be.an('array').that.is.empty;
  });
});