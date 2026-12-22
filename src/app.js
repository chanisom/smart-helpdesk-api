import express from 'express';
import errorHandler from './middlewares/errorHandler.js';
import AppError from './utils/AppError.js';
import categoriesRouter from './routes/categories.routes.js';
import ticketsRouter from './routes/tickets.routes.js';
import swaggerUi from 'swagger-ui-express';
import openApiDocument from './docs/openapi.json' with { type: 'json' };

const app = express();
app.use(express.json());

app.use(categoriesRouter);
app.use(ticketsRouter);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openApiDocument));

app.use((req, res) => {
  throw new AppError('Route not found', 404);
});

app.use(errorHandler);

export default app;