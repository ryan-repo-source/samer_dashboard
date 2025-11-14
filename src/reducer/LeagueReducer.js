const LeagueReducer = (state, action) => {
    switch (action.type) {
        case "IS_LOADING":
            return {
                ...state,
                isloading: true,
                success: null,
                isError: null,
            };
        case "IS_ERROR":
            return {
                ...state,
                isloading: false,
                isError: action.payload,
                success: null,
            };
        case "SUCCESS":
            return {
                ...state,
                success: action.payload,
                isloading: false,
                isError: null,
            };
        case "CREATED_LEAGUE":
            return {
                ...state,
                createdLeagueId: action.payload,
                success: null,
            };
        case "LEAGUE_SETTING":
            return {
                ...state,
                success: null,
                isloading: false,
                isError: null,
                LeagueDetail: action.payload,
            };
        case "LEAGUE_CONFIG":
            return {
                ...state,
                LeagueConfig: action.payload,
            };
        case "MY_TEAM":
            return {
                ...state,
                success: null,
                isloading: false,
                isError: null,
                my_team: action.payload,
            };
        case "All_LEAGUES":
            return {
                ...state,
                success: null,
                isloading: false,
                isError: null,
                all_leagues: action.payload,
                selectedLeague: {
                    value: action.payload[0].uuid,
                    label: action.payload[0].name,
                },
            };
        case "SELECTED_LEAGUE":
            return {
                ...state,
                success: null,
                isloading: false,
                isError: null,
                selectedLeague: action.payload,
            };
            
        default:
            return state;
    }
}

export default LeagueReducer;