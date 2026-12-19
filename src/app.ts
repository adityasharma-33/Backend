import express from 'express'
import authRouter from './modules/Auth/auth.router'
import userRouter from './modules/user/router/user.router'
import errorMiddleware from './middlewares/error.middleware'

const app = express();

app.use(express.json());

// Routes
app.get("/health", (req, res) => {
  res.status(200).json({
    message: "server is running"
  });
});

app.use("/api/auth", authRouter);
app.use("/api/user",userRouter);

// Error handling must be the last middleware
app.use(errorMiddleware);

export default app;