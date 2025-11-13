import axiosClient from "./axiosClient"

export const AuthApi = {
    login : async (email: string, password: string) => {
        const response = await axiosClient.post("/auth/login/dev",
            {
                email: email,
                password: password
            }
        )
        return response;
    }
}