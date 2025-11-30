import * as SecureStore from "expo-secure-store";

interface Token {
  access_token: string;
  expiresIn: string;
}

interface ProfilePicture {
  id: number;
  img_name: string;
  is_active: boolean;
}

interface User {
  id: number;
  first_name: string;
  last_name: string | null;
  role: string;
  profile_picture: ProfilePicture;
}

export interface UserData {
  token: Token;
  user: User;
}

export const getUserData = async (): Promise<UserData | null> => {
  try {
    const jsonValue = await SecureStore.getItemAsync("userData");
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error("Error retrieving user data:", error);
    return null;
  }
};
