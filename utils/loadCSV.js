const fs = require("fs");

const csv = require("csv-parser");

const loadCSV = () => {

  return new Promise((resolve, reject) => {

    const results = [];

    fs.createReadStream("data/mock-cdr.csv")

      .pipe(csv())

      .on("data", (data) => {

        results.push(data);

      })

      .on("end", () => {

        resolve(results);

      })

      .on("error", (err) => {

        reject(err);

      });

  });
};

module.exports = loadCSV;