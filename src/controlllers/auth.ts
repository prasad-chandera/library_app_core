import { Request, Response } from 'express'
import admin from 'firebase-admin'
import User from '../models/users.mysql'
import { CustomError } from '../middlewares/errorHandler'
import { signupSchema, SignupRequest } from '../schemas/user'
import { ZodError } from 'zod'

/**
 * Get user profile
 * Requires: Firebase authentication token (via getFirebaseUser middleware)
 * Returns: User profile data from database
 */
export const getProfile = async (
	req: Request,
	res: Response
): Promise<void> => {
    const response: {
		status: 'FAILED' | 'SUCCESS'
		message: string | null
		error: string | null
		data: User
	} = {
		status: 'FAILED',
		message: null,
		error: null,
		data: {} as User
	}
	try {
		// Check if user is authenticated via Firebase
		if (!req.fbUser) {
			const error = new CustomError(
				'UNAUTHORIZED',
				'Authentication required. Please provide a valid Firebase token.'
			)
			error.throwError(req, res)
			return
		}

		// Find user by Firebase UID
		const user = await User.findOne({
			where: { uid: req.fbUser.uid },
			attributes: [
				'idUser',
				'uid',
				'emailId',
				'firstName',
				'lastName',
				'gender',
				'profileImageUrl',
				'createdAt'
			]
		})

		if (!user) {
			const error = new CustomError(
				'ENTITY_NOT_FOUND',
				'User profile not found. Please complete your registration.'
			)
			error.throwError(req, res)
			return
		}

		response.status = 'SUCCESS'
		response.data = user as User
		res.status(200).json(response)
	} catch (err) {
		const error = new CustomError(
			'UNPROCESSABLE_ENTITY',
			err instanceof Error ? err.message : 'Failed to retrieve user profile.'
		)
		error.throwError(req, res)
	}
}

/**
 * Signup endpoint
 * Creates a user in Firebase and database
 * Public endpoint - no authentication required
 */
export const signup = async (
	req: Request,
	res: Response
): Promise<void> => {
	const response: {
		status: 'FAILED' | 'SUCCESS'
		message: string | null
		error: string | null
		data?: { idUser: number; uid: string; emailId: string }
	} = {
		status: 'FAILED',
		message: null,
		error: null
	}

	try {
		// Validate request body
		let validatedData: SignupRequest
		try {
			validatedData = signupSchema.parse(req.body)
		} catch (validationErr) {
			const error = new CustomError(
				'BAD_REQUEST',
				'Validation failed',
				validationErr as ZodError
			)
			error.throwError(req, res)
			return
		}

		// Check if user already exists in database
		const existingUser = await User.findOne({
			where: { emailId: validatedData.emailId }
		})

		if (existingUser) {
			const error = new CustomError(
				'CONFLICT',
				'User with this email already exists.'
			)
			error.throwError(req, res)
			return
		}

		// Create user in Firebase
		const firebaseUser = await admin.auth().createUser({
			email: validatedData.emailId,
			password: validatedData.password,
			displayName: `${validatedData.firstName} ${validatedData.lastName || ''}`
		})

		// Create user in database
		const newUser = await User.create({
			uid: firebaseUser.uid,
			firstName: validatedData.firstName,
			lastName: validatedData.lastName || null,
			emailId: validatedData.emailId,
			gender: validatedData.gender || null,
			profileImageUrl: validatedData.profileImageUrl || null,
			createdAt: new Date()
		})

		response.status = 'SUCCESS'
		response.message = 'User registered successfully.'
		response.data = {
			idUser: newUser.idUser,
			uid: firebaseUser.uid,
			emailId: validatedData.emailId
		}
		res.status(201).json(response)
	} catch (err) {
		// Handle Firebase-specific errors
		if (err instanceof Error && 'code' in err) {
			const firebaseErr = err as { code: string; message: string }
			if (firebaseErr.code === 'auth/email-already-exists') {
				const error = new CustomError(
					'CONFLICT',
					'Email already exists in Firebase.'
				)
				error.throwError(req, res)
				return
			}
		}

		const error = new CustomError(
			'UNPROCESSABLE_ENTITY',
			err instanceof Error ? err.message : 'Failed to register user.'
		)
		error.throwError(req, res)
	}
}
