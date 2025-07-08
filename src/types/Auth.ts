export enum UserType {
    CLIENT = 'CLIENT',
    ARTISAN = 'ARTISAN'
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    username: string;
    email: string;
    password: string;
    userType: UserType;
    // Additional fields for artisans
    shopName?: string;
    description?: string;
    specialty?: string;
}

export interface AuthResponse {
    token: string;
    user: {
        id: number;
        username: string;
        email: string;
        userType: UserType;
        // Additional fields for artisans
        shopName?: string;
        description?: string;
        specialty?: string;
    };
}