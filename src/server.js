require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.API_PORT || 3000;

connectDB();

app.listen(PORT, () => {
  console.log(`Servidor iniciado en puerto ${PORT}`);
  console.log(`Ambiente activo: ${process.env.NODE_ENV}`);
});