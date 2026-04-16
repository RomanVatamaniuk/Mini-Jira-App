import { User } from "./user.interface"
export type LoginCredentials = Pick<User, 'email' | 'password'>;