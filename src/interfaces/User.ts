export type UserGenderType = 'MALE' | 'FEMALE' | 'OTHER'


export interface UserInterface {
	idUser: number
	uid?: string
	emailId?: string
	firstName?: string
	lastName?: string | null
	gender?: UserGenderType
	createdAt?: Date
}