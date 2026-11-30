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

export interface UpdateUserPayload {
  username: string
  email: string
  bio: string | null
  image: string | null
  password?: string
}

export interface AuthUserResponse {
  user: AuthUser
}

export interface PublicProfile {
  username: string
  bio: string | null
  image: string | null
  following: boolean
}

export interface PublicProfileResponse {
  profile: PublicProfile
}
