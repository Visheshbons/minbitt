import express from "express";
import chalk from "chalk";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.status(200).render("index");
});

app.get("/socials", (req, res) => {
  res.status(200).render("socials");
});

// 404
app.use((req, res, next) => {
  res.status(404).render("error", { error: 404 });
});

// 500
app.use((err, req, res, next) => {
  const errCode = err.status || 500;
  res.status(errCode).render("error", { error: errCode });
});

app.listen(port, () => {
  console.log(`Server started on port ${chalk.green(port)}`);
});
