import express, { Request, Response } from "express";
import { serve } from "inngest/express";
import { inngest } from "./inngest";
import {functions as inngestFunctions} from "./inngest/functions";
import cors from "cors";
import { logger } from "../utils/logger";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/api/inngest",
  serve({client:inngest,functions:inngestFunctions}));

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World");
});

app.get("/api/chat", (req: Request, res: Response) => {
   res.send("hi how may i help you today");
});

// Simple trigger to test Inngest function locally
app.post("/api/events/hello", async (req: Request, res: Response) => {
  try {
    const email = (req.body && req.body.email) || "world@example.com";
    await inngest.send({ name: "test/hello-world", data: { email } });
    res.json({ ok: true });
  } catch (err) {
    logger.error("Failed to send Inngest event", err);
    res.status(500).json({ ok: false });
  }
});


const startServer = async () => {
  try {

    // Then start the server
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      logger.info(`Server is running on port ${PORT}`);
      logger.info(
        `Inngest endpoint available at http://localhost:${PORT}/api/inngest`
      );
    });
  } catch (error) {
    logger.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();