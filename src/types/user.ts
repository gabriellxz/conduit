export interface User {
  username: string
  email: string
  password: string
}

export interface UserLogin {
  email: string;
  password: string;
}

export interface AuthUser extends User {
  username: string
  email: string
  token: string
  bio: string | null
  image: string | null
}

export interface AuthUserResponse {
  user: AuthUser
}
