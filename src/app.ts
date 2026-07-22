import express, { type Application } from 'express';
import testRoutes from './routes/test.route.ts'

const app: Application = express();

app.use(express.json());
app.use('/api/v1/users', testRoutes); 

export default app;