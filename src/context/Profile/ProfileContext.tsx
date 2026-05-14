import { createContext } from "react";

export type User = {
    id: number;
    name: string
    username: string;
    email: string;
    phone: string;
    website: string
}

// Complex State
export type UserState = {
    loading: boolean;
    error: string | null;
    user: User | null
}
// Action State
// An event took place 
// تغيير حالة state
export type UserActions =
    | { type: "FETCH_START" }
    | { type: "FETCH_SUCCESS", payload: User }
    | { type: "FETCH_ERROR", error: string }
    | { type: "CLEAR_USER", }
    | { type: "UPDATE_USER", payload: Partial<User> }


export const initialUserState: UserState = {
    loading: false,
    error: null,
    user: null
}
type ProfileContextTypes = {
    // username: string
    // setUserName: React.Dispatch<React.SetStateAction<string>>;
    // role: string
    // setRole: React.Dispatch<React.SetStateAction<string>>;
    // defaultRole: string

    state: UserState;
    dispatch: React.Dispatch<UserActions>
}



export const ProfileContext = createContext<ProfileContextTypes | null>(null)




