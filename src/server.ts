import express from "express";
import cors from "cors";
import helmet from "helmet";
import { getFirebaseUser ,getUserDetails} from "./middlewares/auth"; 
import indexRouter from './routes/index'

const app = express();

app.use(helmet());
app.use(cors());

// Body parsers
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ extended: false, limit: '50mb' }))


// Health check
app.get("/", (_req, res) => {
  res.json({ message: "Library API is running" });
});

app.use('/', getFirebaseUser)
app.use('/', getUserDetails)
app.use('/api', indexRouter)
// TODO: mount routes
// TODO: mount Swagger docs

app.use(
	(
		err: Error,
		req: express.Request,
		res: express.Response,
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		_next: express.NextFunction
	) => {
		// Log error for debugging
		// eslint-disable-next-line no-console
		console.error('[Global Error Handler]', {
			error: err.message,
			stack: err.stack,
			path: req.path,
			method: req.method
		})

		// Determine status code
		const statusCode = (err as { statusCode?: number }).statusCode || 500

		// Send error response
		res.status(statusCode).json({
			error: err.name || 'InternalServerError',
			message: err.message || 'An unexpected error occurred',
			...(process.env.NODE_ENV === 'development' && { stack: err.stack })
		})
	}
)
export default app;