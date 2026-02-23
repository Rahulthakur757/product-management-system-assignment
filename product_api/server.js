require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const connect = require("./database")
const product = require("./routes/product")
app.use(cors());
app.use(express.json());
app.use(product)
connect();
const PORT = process.env.PORT || 3000;

app.listen(PORT, (Error) => {
    if(Error) {
        console.log(Error);
    } else {
        console.log(`Server is running on port ${PORT}`)
    }
})