import "dotenv/config";
import app from "./app.js";

const port = Number(process.env.PORT || 4000);
const server = app.listen(port, () => {
  // Do not print environment values or credentials.
  process.stdout.write(`Enso Curates API listening on port ${port}\n`);
});

function closeServer(signal) {
  server.close((error) => {
    if (error) {
      process.stderr.write(`API shutdown failed after ${signal}.\n`);
      process.exitCode = 1;
    }
  });
}

process.once("SIGINT", () => closeServer("SIGINT"));
process.once("SIGTERM", () => closeServer("SIGTERM"));
