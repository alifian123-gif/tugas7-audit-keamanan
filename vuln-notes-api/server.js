
import express from "express";
import _ from "lodash";
import jwt from "jsonwebtoken";

const app = express();
app.use(express.json());

// Secret dummy untuk simulasi audit lokal
const SECRET_TOKEN = "super_secret_key_jangan_dishare_12345";

app.get("/", (req, res) => {
  res.json({
    status: "OK",
    message: "API Berjalan"
  });
});

app.post("/profile", (req, res) => {
  const defaultProfile = {
    role: "mahasiswa",
    active: true
  };

  const updated = _.merge(defaultProfile, req.body);
  res.json(updated);
});

app.get("/error-test", (req, res) => {
  jwt.sign({ user: "admin" }, SECRET_TOKEN);
  throw new Error("Uji coba error praktikum");
});

app.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000");
});
