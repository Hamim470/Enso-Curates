import { randomUUID } from "node:crypto";
import cors from "cors";
import express from "express";
import { mapValidationErrors, sendError, sendSuccess } from "./contracts/api.js";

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
  sendSuccess(res, { status: "ok" });
});

app.use((req, res) => {
  sendError(res, {
    status: 404,
    code: "NOT_FOUND",
    message: "The requested resource was not found.",
    requestId: req.requestId,
  });
});

const ERROR_CODES = {
  400: "BAD_REQUEST",
  401: "UNAUTHENTICATED",
  403: "FORBIDDEN",
  404: "NOT_FOUND",
  409: "CONFLICT",
  422: "VALIDATION_ERROR",
  429: "RATE_LIMITED",
  503: "SERVICE_UNAVAILABLE",
};

export function errorHandler(error, req, res, _next) {
  const isValidation = error?.name === "ValidationError" || error?.code === "VALIDATION_ERROR";
  const candidate = isValidation ? 422 : Number(error?.status ?? error?.statusCode);
  const isKnown = (candidate >= 400 && candidate < 500) || candidate === 503;
  const status = isKnown ? candidate : 500;
  const code = ERROR_CODES[status] ?? (status < 500 ? "BAD_REQUEST" : "INTERNAL_ERROR");

  let message = "The request could not be processed.";
  if (isValidation) message = "Please correct the highlighted fields.";
  else if (status >= 500) message = "An unexpected server error occurred.";

  // Log without the query string, which may contain personal data.
  console.error(JSON.stringify({
    level: status >= 500 ? "error" : "warn",
    requestId: req.requestId,
    method: req.method,
    path: req.originalUrl.split("?")[0],
    status,
    code,
    timestamp: new Date().toISOString(),
  }));

  sendError(res, {
    status,
    code,
    message,
    fields: isValidation ? mapValidationErrors(error) : undefined,
    requestId: req.requestId,
  });
}

// Keep error handling last so parser errors and route errors use the API envelope.
app.use(errorHandler);

export default app;