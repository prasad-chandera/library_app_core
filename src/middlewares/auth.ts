import { Request, Response, NextFunction } from 'express'
import firebase from 'firebase-admin'

declare module 'express-serve-static-core' {
	interface Request {
		fbUser?: {
			uid: string
			token: string
			emailId?: string
			emailVerified?: boolean
		}
		user?: UserInterface
	}
}

import { UserInterface } from '../interfaces/User'
import User from '../models/users.mysql'
import { CustomError } from './errorHandler'
import { Platforms } from './headers'


export function getFirebaseUser(
	req: Request,
	_res: Response,
	next: NextFunction
): void {
	const accessToken = req?.headers?.authorization
	if (!accessToken) {
		next()
	} else {
		firebase
			.auth()
			.verifyIdToken(accessToken as string)
			.then((decodedToken) => {
				req.fbUser = {
					uid: decodedToken.uid,
					token: accessToken,
					emailId: decodedToken.email,
					emailVerified: decodedToken.email_verified
				}
				next()
			})
			.catch((err) => {
				const error = new CustomError(
					'UNAUTHORIZED',
					err?.message || 'Access token is invalid or expired.'
				)
				error.throwError(req, _res)
			})
	}
}

export async function getUserDetails(
	req: Request,
	res: Response,
	next: NextFunction
): Promise<void> {
	try {
        const platform = req.headers.platform
        if (!Platforms.includes(platform as string)) {
            const error = new CustomError('FORBIDDEN', 'Source headers missing.')
            error.throwError(req, res)
            return
        }
		if (!req.fbUser) {
			next()
			return
		}

       

		const { uid } = req.fbUser
		const user = await User.findOne({
			where: { uid, status: 'ACTIVE' }
		})
		if (!user) {
			const error = new CustomError('FORBIDDEN', 'User not found or inactive.')
			error.throwError(req, res)
			return
		}


		req.user = {
			idUser: user.idUser,
			uid: user.uid || '',
			firstName: user.firstName || '',
			lastName: user.lastName || '',
			emailId: user.emailId || '',
		}
		next()
	} catch (err) {
		let message = ''
		if ((err as Error)?.message) {
			message = `: ${(err as Error).message}`
		}
		const error = new CustomError(
			'INTERNAL_SERVER_ERROR',
			`An error occurred while fetching user details${message}.`
		)
		error.throwError(req, res)
	}
}