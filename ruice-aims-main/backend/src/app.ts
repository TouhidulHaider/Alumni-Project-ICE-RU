import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import morgan from "morgan";

import { ENV } from "./config/env.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import security from "./middlewares/security.js";
import academicRecord from "./routes/academicRecord.route.js";
import auth from "./routes/auth.route.js";
import event from "./routes/event.route.js";
import faq from "./routes/faq.route.js";
import story from "./routes/story.route.js";
import job from "./routes/job.route.js";
import user from "./routes/user.route.js";
import logger from "./utils/logger.js";
import User from "./models/user.model.js";
import { getDataFromId, users } from "./utils/data.js";
import homePage from "./routes/homepage.route.js";

const app = express();

app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());
app.use(
  cors({
    origin: ENV.CLIENT_URL,
    credentials: true,
  })
);

if (ENV.NODE_ENV === "development") {
  app.use(morgan("dev"));
} else {
  app.use(
    morgan("combined", {
      stream: {
        write: (message) => logger.info(message.trim()),
      },
    })
  );
}

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(limiter);
app.use(security);

app.post("/api/v1/auth/seed", async (req, res, next) => {
  try {
    await User.deleteMany({});

    for (const user of users) {
      const { session, batchNo, graduationYear, role } = await getDataFromId(user.uniId);
      user.session = session;
      user.batchNo = batchNo;
      user.graduationYear = graduationYear;
      user.role = role;
    }

    const inserted = await User.insertMany(users);

    res.status(201).json({
      success: true,
      message: `${inserted.length} users seeded successfully`,
      users: inserted,
    });
  } catch (error) {
    next(error);
  }
});

app.get("/", (req, res) => {
  res.send("Server is Ok!");
});

app.use("/api/v1/auth", auth);
app.use("/api/v1/users", user);
app.use("/api/v1/academic-records", academicRecord);
app.use("/api/v1/faqs", faq);
app.use("/api/v1/stories", story);
app.use("/api/v1/events", event);
app.use("/api/v1/jobs", job);
app.use("/api/v1/homepage", homePage);

app.use(errorHandler);

export default app;
