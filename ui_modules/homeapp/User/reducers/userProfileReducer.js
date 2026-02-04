import { userProfileConstants } from '../constants/userProfileConstants.js';

export function userProfileReducer(state = {}, action) {
  switch (action.type) {
    case userProfileConstants.USER_PROFILE_FETCH_SUCCESS:
      return {
        getUserProfileSuccess: true,
      };

    case userProfileConstants.USER_PROFILE_FETCH_FAILURE:
      return {
        getUserProfileFailure: true,
      };

    default:
      return state
  }
}
