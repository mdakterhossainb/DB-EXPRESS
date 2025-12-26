import express from "express";
import rateLimit from "express-rate-limit";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import router from "./routes/api.js";
import {
  DATABASE,
  MAX_JSON_SIZE,
  PORT,
  REQUEST_NUMBER,
  REQUEST_TIME,
  URL_ENCODE,
  WEB_CACHE,
} from "./config/config.js";
const app = express();
app.use(cors());
app.use(express.json({ limit: MAX_JSON_SIZE }));
app.use(express.urlencoded({ extended: URL_ENCODE }));
app.use(helmet());
app.use(cookieParser());

//LIMIT
const limiter = rateLimit({
  windowMs: REQUEST_TIME,
  max: REQUEST_NUMBER,
});
app.use(limiter);
//cache
app.set("etag", WEB_CACHE);

mongoose
  .connect(DATABASE, { autoIndex: true })
  .then(() => {
    console.log("database connected");
  })
  .catch(() => console.log(`data cccccccc error `));
app.use("/api/v1", router);

app.listen(PORT, () => {
  console.log(`SERVER IS RUNNING ON PORT http://localhost:${PORT}`);
});

export default app;
