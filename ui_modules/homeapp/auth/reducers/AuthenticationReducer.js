import { userConstants } from '../constants/UserConstants.js';

//let user = JSON.parse(localStorage.getItem('user'));
let user = '';
const initialState = user ? { loggedIn: true, user } : {};

export function authentication(state = {}, action) {
  console.log('authentication reducer: action:',action,', state:',state);
  switch (action.type) {
    case userConstants.LOGIN_REQUEST:
      return {
        loggingIn: true,
        user: action.useremail
      };
    case userConstants.LOGIN_SUCCESS:
      return {
        loggedIn: true,
        user: action.useremail
      };
    case userConstants.LOGIN_FAILURE:
      return {
        loginFailed: true
      };
    case userConstants.LOGOUT:
      return {};

    case userConstants.LOGIN_FORGOT_REQUEST:
    return {
            loginForgotIn: true
          };
    case userConstants.LOGIN_FORGOT_SUCCESS:
    return {
            loginForgotSuccess: true,
            user: action.user
          };
    case userConstants.LOGIN_FORGOT_FAILURE:
    return {
            loginForgotFailed: true
          };
    case userConstants.LOGIN_FORGOT_SETPSW_REQUEST:
    return {
            loginForgotSetPswIn: true
          };
    case userConstants.LOGIN_FORGOT_SETPSW_SUCCESS:

    return {
            loginForgotSetPswSuccess: true,
            user: action.user
          };
    case userConstants.LOGIN_FORGOT_SETPSW_FAILURE:
    return {
            loginForgotSetPswFailed: true
          };
    case userConstants.LOGIN_CLEAR:
      return {};

    default:
      return state
  }
}
