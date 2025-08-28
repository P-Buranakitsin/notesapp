import { ID } from "react-native-appwrite";
import { account } from "./appwrite";

const authService = {
    // Register User
    async register(email, password) {
        try {
            const response = await account.create(ID.unique(), email, password);
            return response;
        } catch (error) {
            return { error: error.message || "Registration failed." };
        }
    },

    async login(email, password) {
        try {
            const response = await account.createEmailPasswordSession(email, password);
            return response;
        } catch (error) {
            return { error: error.message || "Login failed." };
        }
    },

    // Get logged-in user
    async getUser() {
        try {
            const response = await account.get();
            return response;
        } catch (error) {
           return null;
        }
    },

    // Logout user
    async logout() {
        try {
            await account.deleteSession("current");
        } catch (error) {
            return { error: error.message || "Logout failed." };
        }
    }
}

export default authService;