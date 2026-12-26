import { serve } from "bun";
import index from "./index.html";

const isDevelopment =
  process.env.NODE_ENV !== "production" &&
  process.execArgv.some((flag) => flag === "--hot" || flag === "--watch");

const server = serve({
  routes: {
    "/*": index,

    "/api/hello": {
      GET() {
        return Response.json({
          message: "Hello, world!",
          method: "GET",
        });
      },
      PUT() {
        return Response.json({
          message: "Hello, world!",
          method: "PUT",
        });
      },
    },

    "/api/hello/:name": (req) => {
      const name = req.params.name;
      return Response.json({
        message: `Hello, ${name}!`,
      });
    },
  },

  development: isDevelopment && {
    hmr: true,
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
