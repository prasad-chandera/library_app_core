import { Router } from 'express'
import { getProfile, signup } from '../controlllers/auth'

const router = Router()

/**
 * POST /api/auth/signup
 * Registers a new user in Firebase and database
 * Public endpoint - no authentication required
 */
router.post('/signup', signup)

/**
 * GET /api/auth/profile
 * Fetches the authenticated user's profile from the database
 * Requires: Firebase ID token in Authorization header
 * Note: getFirebaseUser middleware is applied globally in server.ts
 */
router.get('/profile', getProfile)

export default router
