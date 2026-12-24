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

export type University = {
    id: number
    name: string
    points: number
}

export const universities: University[] = [
    { id: 1, name: 'Universitet A', points: 10305 },
    { id: 2, name: 'Universitet B', points: 12480 },
    { id: 3, name: 'Universitet C', points: 8120 },
    { id: 4, name: 'Universitet D', points: 11920 },
    { id: 5, name: 'Universitet E', points: 6540 },
    { id: 6, name: 'Universitet F', points: 9210 },
]

export type HowWorks = {
    id: number,
    title: string,
    descp: string
}

export const howWorks: HowWorks[] = [
    { id: 1, title: "Ro'yxatdan o'ting", descp: "Elektron pochta orqali hisob oching, bir daqiqa ketadi." },
    { id: 2, title: "Universitetingizni tanlang", descp: "Profilingizga o'qiydigan universitetni biriktiring." },
    { id: 3, title: "Ball to'plang", descp: "Savollarga to'g'ri javob bering, har bir ball universitetingizga yoziladi." }
]

export type UpdateUser = {
    id: number
    username?: string
    firstName?: string 
    lastName?: string 
    email?: string 
}