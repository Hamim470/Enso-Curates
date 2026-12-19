import { randomUUID } from "node:crypto";
import cors from "cors";
import express from "express";

const app = express();

app.disable("x-powered-by");

app.use((req, res, next) => {
  const incomingId = req.get("X-Request-Id");
  const requestId = incomingId && /^[A-Za-z0-9._:-]{1,128}$/.test(incomingId)
    ? incomingId
    : randomUUID();
  req.requestId = requestId;
  res.setHeader("X-Request-Id", requestId);
  next();
});

app.use(cors({
  origin(origin, callback) {
    const allowedOrigin = process.env.CLIENT_ORIGIN;
    if (!origin || (allowedOrigin && origin === allowedOrigin)) {
      callback(null, true);
      return;
    }
    callback(null, false);
  },
  credentials: true,
}));

app.use(express.json({ limit: "1mb", strict: true }));

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    data: { status: "ok" },
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: "NOT_FOUND",
      message: "The requested resource was not found.",
      requestId: req.requestId,
    },
  });
});

export function errorHandler(error, req, res, _next) {
  const candidateStatus = Number(error.status ?? error.statusCode);
  const status = candidateStatus >= 400 && candidateStatus < 500 ? candidateStatus : 500;
  const code = status === 413 ? "BAD_REQUEST" : status === 400 ? "BAD_REQUEST" : "INTERNAL_ERROR";
  const message = status < 500
    ? "The request could not be processed."
    : "An unexpected server error occurred.";

  res.status(status).json({
    success: false,
    error: {
      code,
      message,
      requestId: req.requestId,
    },
  });
}

// Keep error handling last so parser errors and route errors use the API envelope.
app.use(errorHandler);

export default app;
