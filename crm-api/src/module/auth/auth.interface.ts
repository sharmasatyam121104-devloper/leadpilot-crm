export interface accessTokenPayloadInterface {
    fullname: string;
    workspace_id: string;
    userId: string;
    role: string;
}

export interface LoginInputInterface {
    email: string;
    password: string;
}