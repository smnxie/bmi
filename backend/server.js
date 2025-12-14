const express = require("express");
const cors = require("cors");

const bmiRouter = require("./src/api/bmi");


const app = express();


app.use(cors());
app.use(express.json());


app.use("/api/bmi", bmiRouter);


const PORT = 3000;
app.listen(PORT, () => {
  console.log("BMI API server started on port " + PORT);
});

