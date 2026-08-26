export const initialState = {
    isAuthenticated:false,
    userDetails:null
}

export function LoginDetailsReducer(state, action) {

    switch (action.type) {
        case "USER_DETAILS":
            return {
                ...state,
                isAuthenticated: true,
                userDetails: action.payload,
            };
        default:
            return state; 
    }
}