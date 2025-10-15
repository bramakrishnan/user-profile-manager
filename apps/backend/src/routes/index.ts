import { Router } from 'express';
import authRoutes from '../modules/auth/auth.routes';
import profileRoutes from '../modules/profile/profile.routes';
import githubRoutes from '../modules/github/github.routes';
import healthRoutes from '../health/health.routes';
import { apiLimiter } from '../config/rateLimit';
import { store } from '../store/memory';
import { Router as ExpressRouter } from 'express';

const router: import('express').Router = Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/profile', apiLimiter, profileRoutes);
router.use('/github', githubRoutes);

// Dev-only debug routes
if (process.env.NODE_ENV !== 'production') {
	const debugRouter: import('express').Router = ExpressRouter();
	debugRouter.get('/users', (_req, res) => {
		// return array of user objects
		const users = Array.from(store.users.values());
		res.json({ users });
	});

	router.use('/debug', debugRouter);
}

export default router;
