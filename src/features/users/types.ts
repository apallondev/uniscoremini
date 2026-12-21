export type User = {
    id: number,
    username: string,
    firstName: string,
    lastName: string,
    email: string,
    role: 'admin' | 'moderator' | 'user'
}

export type LoginBody = { username: string, password: string }

export type Loginresponse = User & { accessToken: string, refreshToken: string }

export type UsersResponse = {
    users: User[],
    total: number,
    skip: number,
    limit: number
}