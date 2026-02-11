import actionTypes from "../actions/actionTypes";
import { getAllCodeService } from "../../services/userService";

const initialState = {
  isLoadingGender: false,
  gender: [],
  role: [],
  position: [],
  users: [],
  topDoctors: [],
  allDoctors:[]
};

// const adminReducer = (state = initialState, action) => {
//     switch (action.type) {

//         case actionTypes.FETCH_GENDER_START:
//             let copyState = {...state};
//             copyState.isLoadingGender = true;

//             console.log('Van Phu Duc fire fetch gender start', action )
//             return {
//                 ...copyState,
//             }
//         case actionTypes.FETCH_GENDER_SUCCESS:
//             let copyState1 = {...state};
//             copyState.gender = action.data;
//             copyState.isLoadingGender = false;
//             console.log('Van Phu Duc fire fetch gender start', action )

//             return {
//                 ...copyState1
//             }

//          case actionTypes.FETCH_GENDER_FAILED:
//             let copyState2 = {...state};
//             copyState.gender = [];
//             copyState.isLoadingGender = false;
//             return {
//                 ...copyState2,
//                 gender: []
//             }

//         default:
//             return state

//     }
// }

const adminReducer = (state = initialState, action) => {
  switch (action.type) {
    case actionTypes.FETCH_GENDER_START:
      return {
        ...state,
        isLoadingGender: true,
      };

    case actionTypes.FETCH_GENDER_SUCCESS:
      return {
        ...state,
        gender: action.data,
        isLoadingGender: false,
      };

    case actionTypes.FETCH_GENDER_FAILED:
      return {
        ...state,
        gender: [],
        isLoadingGender: false,
      };
    case actionTypes.FETCH_POSITION_SUCCESS:
      state.position = action.data;
      return {
        ...state,
      };

    case actionTypes.FETCH_POSITION_FAILED:
      state.position = [];
      return {
        ...state,
      };
    case actionTypes.FETCH_ROLE_SUCCESS:
      state.roles = action.data;

      return {
        ...state,
      };

    case actionTypes.FETCH_ROLE_FAILED:
      state.roles = [];
      return {
        ...state,
      };

    case actionTypes.FETCH_ALL_USERS_SUCCESS:
      return {
        ...state,
        users: action.users,
      };

    case actionTypes.FETCH_ALL_USERS_FAILED:
      return {
        ...state,
        users: [],
      };

    case actionTypes.FETCH_TOP_DOCTORS_SUCCESS:
      state.topDoctors = action.dataDoctors;
      return {
        ...state,
      topDoctors: action.dataDoctors,
      };

      case actionTypes.FETCH_TOP_DOCTORS_FAILED:
      state.topDoctors = [];
      return {
        ...state,
      topDoctors: [],
      };


      case actionTypes.FETCH_ALL_DOCTORS_SUCCESS:
      state.allDoctors = action.dataDr;
      return {
        ...state,
      };

      case actionTypes.FETCH_ALL_DOCTORS_FAILED:
      state.allDoctors = [];
      return {
        ...state,
      };

      

    default:
      return state;
  }
};

export default adminReducer;
