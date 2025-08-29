
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import compression from 'compression';
// import rateLimit from 'express-rate-limit';
import path from 'path';
import baseRoutes from './src/baseRoutes/index.js';
import errorHandler from './src/middlewares/errorHandler.js';

const app = express();

// === Middleware ===
app.use(cors());
app.use(helmet());
app.use(compression());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// === Rate Limiting ===
// const limiter = rateLimit({
//     windowMs: 15 * 60 * 1000, // 15 minutes
//     max: 100, // Limit each IP to 100 requests
// });
// app.use(limiter);

app.use((req, res, next) => {
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  next();
});

// === Serve Static Files ===
app.use(express.static(path.join(path.resolve(), 'public')));

// === API Routes (Centralized) ===
app.use('/api', baseRoutes);

// === 404 Handler ===
app.use((req, res, next) => {
    res.status(404).json({ message: 'Endpoint not found' });
});

// === Central Error Handler ===
app.use(errorHandler);

export default app;
