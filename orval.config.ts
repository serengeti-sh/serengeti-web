import { defineConfig } from "orval";

export default defineConfig({
  api: {
    input: "https://api.serengeti.sh/api/openapi.json",
    output: {
      target: "./src/generated/api/api.ts",
      schemas: "./src/generated/api/model",
      mode: "split",
      client: "react-query",
      httpClient: "fetch",
      baseUrl: "https://api.serengeti.sh/api/v1",
      override: {
        mutator: {
          path: "./src/shared/lib/api-client.ts",
          name: "apiClient",
        },
        // Rename 'callback' to 'authCallback' to avoid conflict with React's useCallback
        operationName: (operation) => {
          if (operation.operationId === "callback") {
            return "authCallback";
          }
          return operation.operationId ?? "";
        },
      },
    },
  },
});
