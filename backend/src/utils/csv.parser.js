/**
 * Parsea un string CSV y extrae las líneas válidas.
 * Formato esperado: file,text,number,hex
 */
const parseCSV = (csvContent) => {
  if (!csvContent) return [];

  const lines = csvContent.split('\n');
  const validLines = [];

  for (let i = 1; i < lines.length; i++) {
    const currentLine = lines[i].trim();
    if (!currentLine) continue;

    const columns = currentLine.split(',');

    // 1. Validar que tenga exactamente 4 columnas
    if (columns.length !== 4) continue;

    const [file, text, numberStr, hex] = columns.map(col => col.trim());

    // 2. Validar que ningún campo de la línea esté vacío
    if (!file || !text || !numberStr || !hex) continue;

    // 3. Validar de forma estricta que 'number' sea un número real y no NaN
    const parsedNumber = Number(numberStr);
    if (isNaN(parsedNumber)) continue;

    // Si pasó todos los filtros, la línea es válida
    validLines.push({
      text,
      number: parsedNumber,
      hex
    });
  }

  return validLines;
};

module.exports = { parseCSV };