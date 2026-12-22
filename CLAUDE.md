# Smart Helpdesk API - Project Rules

- Node.js v22.17.1 + Express, ES Modules only (import/export, no require).
- Layers: routes -> controllers -> services -> repositories.
  No req/res in services. Data access only in repositories.
- Validate input structure with Zod (src/schemas) via a validate middleware.
  Business rules go in services.
- No try/catch in controllers. All errors go to the global errorHandler.
- Error response format:
  { "success": false, "error": { "message": "Ticket not found" } }
- Any change to routes or schemas must also update src/docs/openapi.json.