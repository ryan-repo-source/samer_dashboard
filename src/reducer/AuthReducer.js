const AuthReducer = (state, action) => {
    switch (action.type) {
        case "IS_LOADING":
            return {
                ...state,
                isloading: true,
            };
        case "IS_ERROR":
            return {
                ...state,
                isloading: false,
                isError: true,
            };
        case "AUTH":
            return {
                ...state,
                auth: action.payload,
                isloading: false,
                isError: false,
            };
        default:
            return state;
    }
}

export default AuthReducer;