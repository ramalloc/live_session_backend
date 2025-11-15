import express from "express";
import cors from "cors";
import { prisma } from "./db.js";
import { v4 as uuidv4 } from "uuid";

const app = express();

app.use(cors());
app.use(express.json());
app.use('/public', express.static('public'));


// ------------------- CREATE SESSION -------------------

app.post("/create-session", async (req, res) => {
  try {
    const uniqueId = uuidv4();
    const userurl = `${process.env.FRONTEND_URL}/player.html?session=${uniqueId}`;

    const session = await prisma.live_sessions.create({
      data: {
        type: "admin",
        unique_id: uniqueId,
        userurl
      },
    });

    res.json({
      success: true,
      session: session,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error creating session" });
  }
});

// ------------------- GET SESSION -------------------

app.get("/session/:id", async (req, res) => {
  try {
    const session = await prisma.live_sessions.findUnique({
      where: { unique_id: req.params.id },
    });

    if (!session) {
      return res.status(404).json({ error: "Session not found" });
    }

    res.json(session);

  } catch (err) {
    res.status(500).json({ error: "Error fetching session" });
  }
});

app.listen(process.env.PORT, () =>
  console.log(`Backend running on port ${process.env.PORT}`)
);
