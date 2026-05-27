const loadCSV = require("../utils/loadCSV");

exports.totalCalls = async (req, res) => {
  try {

    const data = await loadCSV();

    res.json({
      totalCalls: data.length
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

exports.totalDuration = async (req, res) => {

  try {

    const data = await loadCSV();

    const totalDuration = data.reduce((sum, call) => {
      return sum + Number(call.callDuration);
    }, 0);

    res.json({
      totalDuration
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server Error"
    });
  }
};