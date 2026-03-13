import express from "express";

import userRoutes from "./routers/user.routes.ts";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/users", userRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to the User API",
    access: "Use /users to manage users",
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
