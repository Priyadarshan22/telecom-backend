const sql = require("mssql");

exports.getCDRRecords = async (req, res) => {
  try {
    let query = `
      SELECT * FROM CDRRecords
      WHERE 1=1
    `;

    // Filters
    if (req.query.city) {
      query += ` AND city = '${req.query.city}'`;
    }

    if (req.query.callerNumber) {
      query += ` AND callerNumber = '${req.query.callerNumber}'`;
    }

    if (req.query.startDate && req.query.endDate) {
      query += ` AND callStartTime BETWEEN '${req.query.startDate}' AND '${req.query.endDate}'`;
    }

    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = 20;
    const offset = (page - 1) * limit;

    query += `
      ORDER BY id
      OFFSET ${offset} ROWS
      FETCH NEXT ${limit} ROWS ONLY
    `;

    const result = await sql.query(query);

    res.json({
      data: result.recordset,
      page,
    });

  } catch (err) {
    res.status(500).json({
      message: "Error fetching CDR records",
      error: err.message,
    });
  }
};