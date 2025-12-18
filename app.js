const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const app = express();
const categorieRouter = require("./routes/categorie.route");
app.use(express.json());

app.use("/api/categories", categorieRouter);
const articleRouter = require("./routes/article.route");
app.use("/api/articles", articleRouter);
//config dotenv
dotenv.config();
//Les cors
app.use(cors());
//BodyParser Middleware
// Connexion à la base données
mongoose
  .connect(process.env.DATABASECLOUD) //base locale: mongodb://
  .then(() => {
    console.log("DataBase Successfully Connected");
  })
  .catch((err) => {
    console.log("Unable to connect to database", err);
    process.exit();
  });
// requête
app.get("/", (req, res) => {
  res.send("bonjour");
});
const scategorieRouter = require("./routes/scategorie.route");
app.use("/api/scategories", scategorieRouter);

app.listen(process.env.PORT, () => {
  console.log(`Server is listening on port ${process.env.PORT}`);
});
module.exports = app;
