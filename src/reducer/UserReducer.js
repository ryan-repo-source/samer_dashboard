const UserReducer = (state, action) => {
    switch (action.type) {
        case "IS_LOADING1":
            return {
                ...state,
                isLoading1: true,
                isLoading2: false,
                success: null,
            };
        case "IS_LOADING2":
            return {
                ...state,
                isLoading2: true,
                isLoading1: false,
                success: null,
            };
        case "IS_ERROR":
            return {
                ...state,
                isLoading1: false,
                isLoading2: false,
                isError: action.payload,
                success: null,
            };
        case "SUCCESS":
            return {
                ...state,
                success: action.payload,
                isLoading2: false,
                isLoading1: false,
                isError: null,
            };
        default:
            return state;
    }
}

export default UserReducer;