import type { UserActions, UserState } from "./ProfileContext";


function profileReducer(state: UserState, action: UserActions): UserState {
    switch (action.type) {
        case "FETCH_START":
            return { ...state, loading: true };
        case "FETCH_SUCCESS":
            return { ...state, loading: false, user: action.payload }
        case "FETCH_ERROR":
            return { ...state, loading: false, error: action.error }
        case "CLEAR_USER":
            return { ...state, user: null }
        case "UPDATE_USER":
            return { ...state, user: { ...state.user!, ...action.payload } }
    }
}

export default profileReducer