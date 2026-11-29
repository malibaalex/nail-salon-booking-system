import "server-only";
import fs from "node:fs";
import pino from "pino";
import pretty from "pino-pretty";
import { createStream } from "rotating-file-stream";
import { env } from "../env/server";

const nodeEnv = env.NODE_ENV;
const isTest = nodeEnv === "test";
const isDev = nodeEnv === "development";

const level: pino.LevelWithSilent = isTest
  ? "silent"
  : isDev
    ? "debug"
    : "info";
const streamLevel: pino.Level = level === "silent" ? "info" : level;
const logToFile = process.env.LOG_TO_FILE === "true";

const createLogger = (): pino.Logger => {
  const streams: pino.StreamEntry<pino.Level>[] = [];

  // 1. Console / Stdout stream
  if (isDev) {
    // Call pino-pretty directly as a stream function instead of a worker transport
    streams.push({
      level: streamLevel,
      stream: pretty({ colorize: true }),
    });
  } else {
    streams.push({
      level: streamLevel,
      stream: pino.destination({ dest: 1, sync: false }), // stdout
    });
  }

  // 2. Optional Daily Rotating File stream (main-thread, no worker)
  if (logToFile && !isTest) {
    fs.mkdirSync("./logs", { recursive: true });

    const fileStream = createStream("app.log", {
      interval: "1d", // rotate daily
      path: "./logs",
      maxFiles: 7, // keep 7 days of logs (adjust as needed)
    });

    streams.push({
      level: streamLevel,
      stream: fileStream,
    });
  }

  return pino(
    {
      level,
      timestamp: pino.stdTimeFunctions.isoTime,
      redact: [
        "req.headers.authorization",
        "req.headers.cookie",
        'res.headers["set-cookie"]',
      ],
    },
    isTest ? undefined : pino.multistream(streams),
  );
};

const g = globalThis as unknown as { logger?: pino.Logger };
export const logger = g.logger ?? createLogger();
if (nodeEnv !== "production") g.logger = logger;
