const express = require("express");
const sequelize = require("./database");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

sequelize.sync().then(() => {
  console.log('Database synced');
}).catch(err => {
  console.error('Error syncing database:', err);
});

app.use("/api/skills", require("./routes/skillRoutes"));
app.use("/api/reviews", require("./routes/reviewRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));
