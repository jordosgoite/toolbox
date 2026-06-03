const tbxService = require('../services/tbx.service');
const { parseCSV } = require('../utils/csv.parser');

const getFilesData = async (req, requireParam) => {
  try {
    const { fileName } = req.query;
    let filesToProcess = [];

    if (fileName) {
      filesToProcess = [fileName];
    } else {
      filesToProcess = await tbxService.getFilesList();
    }

    const responseData = [];

    await Promise.all(
      filesToProcess.map(async (file) => {
        const content = await tbxService.getFileContent(file);
        if (content) {
          const parsedLines = parseCSV(content);
          if (parsedLines.length > 0) {
            responseData.push({
              file,
              lines: parsedLines
            });
          }
        }
      })
    );

    return responseData;
  } catch (error) {
    throw new Error('Internal Server Error processing files');
  }
};

const filesController = {
  // GET /files/data
  getFilesDataEndpoint: async (req, res) => {
    try {
      const data = await getFilesData(req);
      res.setHeader('Content-Type', 'application/json');
      return res.status(200).json(data);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  },

  // GET /files/list (Opcional)
  getFilesListEndpoint: async (req, res) => {
    try {
      const files = await tbxService.getFilesList();
      return res.status(200).json({ files });
    } catch (error) {
      return res.status(500).json({ error: 'Error fetching files list' });
    }
  }
};

module.exports = filesController;