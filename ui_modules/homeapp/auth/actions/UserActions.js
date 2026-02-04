import { userConstants } from '../constants/UserConstants.js';
import { history } from '../../../common/history/history.js';
import { userService } from '../services/userService.js';
//import { alertActions } from './alertActions.js';
import { progressActions } from '../../../common_components/progress/actions/progressActions.js';
import brandConfig from "../../../../config/brandconfig.js";
import { popupsActions } from '../../../common_components/popups/actions/popupsActions.js';

import Cookies from 'universal-cookie';
const cookies = new Cookies();
export const userActions = {
  login,loginForgot,loginForgotSetPsw,logout,sessAuth,
  register,registerResend,
  clear
}

function sessAuth (){
  return dispatch => {
    //dispatch(start_bg_processing());
    //dispatch (request({useremail}));
    //dispatch(progressActions.brProgressClear())
    //dispatch(progressActions.brProgressIncrement())
    userService.sessAuth().then(
      response => {
                    dispatch(success(response));
                    //dispatch(alertActions.success("Login Successful!"));
                    //dispatch(popupsActions.brFlashPopupAdd('world is full '))
                    //dispatch(stop_bg_processing());
                    //historyProp.push('/');
                    //cookies.set('useremail', useremail, { path: '/', httpOnly: true });
                    //console.log('Cookies set to useremail=', useremail, ', fetching  - ', cookies.get('useremail') || 'Ben');
                    //dispatch(progressActions.brProgressDecrement())
                },
                error => { 
                  window.location.href = brandConfig.domainURL+'/#login';
                  //dispatch(failure(error));
                  //dispatch(alertActions.error(error));
                  //dispatch(stop_bg_processing());
                  //dispatch(progressActions.brProgressDecrement())
                }
    );
  };
  //function start_bg_processing() { return { type: userConstants.BG_PROCESSING_ANIM_START, useremail } }
  //function stop_bg_processing() { return { type: userConstants.BG_PROCESSING_ANIM_STOP, useremail } }
  function request(useremail) { return { type: userConstants.LOGIN_REQUEST, useremail } } //this is received as action by reducers
  function success(useremail) { return { type: userConstants.LOGIN_SUCCESS, useremail } }
  function failure(error) { return { type: userConstants.LOGIN_FAILURE, error } }
};
function login (useremail, password, historyProp, cookiesProp){
  return dispatch => {
    //dispatch(start_bg_processing());
    dispatch (request({useremail}));
    userService.login(useremail,password).then(
      response => {
                    dispatch(success(response));
                    //dispatch(alertActions.success("Login Successful!"));
                    dispatch(popupsActions.brFlashPopupAdd('Login Successful!'))
                    //dispatch(stop_bg_processing());
                    historyProp.push('/');
                    //cookies.set('useremail', useremail, { path: '/', httpOnly: true });
                    //console.log('Cookies set to useremail=', useremail, ', fetching  - ', cookies.get('useremail') || 'Ben');
                },
                error => {
                  dispatch(failure(error));
                  //dispatch(alertActions.error(error));
                  dispatch(popupsActions.brFlashPopupAddError(error.statusText));
                  //dispatch(stop_bg_processing());
                }
    );
  };
  //function start_bg_processing() { return { type: userConstants.BG_PROCESSING_ANIM_START, useremail } }
  //function stop_bg_processing() { return { type: userConstants.BG_PROCESSING_ANIM_STOP, useremail } }
  function request(useremail) { return { type: userConstants.LOGIN_REQUEST, useremail } } //this is received as action by reducers
  function success(useremail) { return { type: userConstants.LOGIN_SUCCESS, useremail } }
  function failure(error) { return { type: userConstants.LOGIN_FAILURE, error } }
};
function loginForgot (useremail, password, historyProp){
  return dispatch => {
    //dispatch(start_bg_processing());
    dispatch (request({useremail}));
    userService.loginForgot(useremail).then(
      user => {
                    dispatch(success(useremail));
                    //dispatch(alertActions.success("Successful!"));
                    dispatch(popupsActions.brFlashPopupAdd("Successful!"));
                    //dispatch(stop_bg_processing());
                    historyProp.push('/forgotsetpsw');
                },
                error => {
                  dispatch(failure(error));
                  //dispatch(alertActions.error(error));
                  dispatch(popupsActions.brFlashPopupAddError(error));
                  //dispatch(stop_bg_processing());
                }
    );
  };
  //function start_bg_processing() { return { type: userConstants.BG_PROCESSING_ANIM_START, useremail } }
  //function stop_bg_processing() { return { type: userConstants.BG_PROCESSING_ANIM_STOP, useremail } }
  function request(user) { return { type: userConstants.LOGIN_FORGOT_REQUEST, user } } //this is received as action by reducers
  function success(user) { return { type: userConstants.LOGIN_FORGOT_SUCCESS, user } }
  function failure(error) { return { type: userConstants.LOGIN_FORGOT_FAILURE, error } }
};

function loginForgotSetPsw (useremail, password, cpassword){
  return dispatch => {
    //dispatch(start_bg_processing());
    dispatch (request({useremail}));
    userService.loginForgotSetPsw(useremail, password, cpassword).then(
      user => {
                    dispatch(success(useremail));
                    //history.push('/');
                    //dispatch(alertActions.success("Successful!"));
                    dispatch(popupsActions.brFlashPopupAdd("Successful!"));
                    //dispatch(stop_bg_processing());
                },
                error => {
                  dispatch(failure(error));
                  dispatch(popupsActions.brFlashPopupAddError(error));
                  //dispatch(alertActions.error(error));
                  //dispatch(stop_bg_processing());
                }
    );
  };
  //function start_bg_processing() { return { type: userConstants.BG_PROCESSING_ANIM_START, useremail } }
  //function stop_bg_processing() { return { type: userConstants.BG_PROCESSING_ANIM_STOP, useremail } }
  function request(user) { return { type: userConstants.LOGIN_FORGOT_SETPSW_REQUEST, user } } //this is received as action by reducers
  function success(user) { return { type: userConstants.LOGIN_FORGOT_SETPSW_SUCCESS, user } }
  function failure(error) { return { type: userConstants.LOGIN_FORGOT_SETPSW_FAILURE, error } }
};
function logout(user, historyProp){

  return dispatch => {
    //dispatch(start_bg_processing());

    userService.logout(user).then(
      response => {
                    dispatch (logout({user}));
                    //dispatch(alertActions.success("Login Successful!"));
                    //dispatch(stop_bg_processing());
                    window.location.href = brandConfig.domainURL;
                    //historyProp.push('/');
                    //cookies.set('useremail', useremail, { path: '/', httpOnly: true });
                    //console.log('Cookies set to useremail=', useremail, ', fetching  - ', cookies.get('useremail') || 'Ben');
                },
                error => {
                  console.log("Error from server in logout web call. error;",error);
                  dispatch(popupsActions.brFlashPopupAddError(error));
                  //dispatch(failure(error));
                  //dispatch(alertActions.error(error));
                  //dispatch(stop_bg_processing());
                }
    )
  };
  function logout(useremail) {
    //clear cookies
    return { type: userConstants.LOGOUT, useremail } }
  //function start_bg_processing() { return { type: userConstants.BG_PROCESSING_ANIM_START, useremail } }
  //function stop_bg_processing() { return { type: userConstants.BG_PROCESSING_ANIM_STOP, useremail } }
  function request(useremail) { return { type: userConstants.LOGIN_REQUEST, useremail } } //this is received as action by reducers
  function success(useremail) { return { type: userConstants.LOGIN_SUCCESS, useremail } }
  function failure(error) { return { type: userConstants.LOGIN_FAILURE, error } }

}
function register(userstruct) {
    return dispatch => {
        //dispatch(start_bg_processing());
        dispatch(request(userstruct));

        userService.register(userstruct)
            .then(
                response => {
                  //console.log("userActions: response...",response);
                  //console.log("resp...",response);Response { type: "basic", url: "http://localhost:3000/auth/register", redirected: false, status: 500, ok: false, statusText: "Internal Server Error Occurred", headers: Headers, bodyUsed: false }
                    dispatch(confirmation_pending());
                    dispatch(popupsActions.brFlashPopupAdd('An email has been sent to your email address. Please click the confirmation link to complete registration. Be sure to check the spam folder.'));
                    //history.push('/login');
                    //dispatch(alertActions.success("Registration Successful!"));
                    //dispatch(stop_bg_processing());
                },
                error => {
                  //console.log("userActions: error...",error);
                    dispatch(failure(error));
                    //dispatch(alertActions.error(error));
                    dispatch(popupsActions.brFlashPopupAddError(error.statusText));
                    //dispatch(stop_bg_processing());
                }
            );
    };

    //function start_bg_processing() { return { type: userConstants.BG_PROCESSING_ANIM_START, userstruct } }
    //function stop_bg_processing() { return { type: userConstants.BG_PROCESSING_ANIM_STOP, userstruct } }
    function request(useremail) { return { type: userConstants.REGISTER_REQUEST, userstruct } }
    function confirmation_pending(useremail) { return { type: userConstants.REGISTER_CONFIRMATION_PENDING, userstruct } }
    function success(useremail) { return { type: userConstants.REGISTER_SUCCESS, userstruct } }
    function failure(error) { return { type: userConstants.REGISTER_FAILURE, error } }
}
function registerResend(userstruct) {
    return dispatch => {
        //dispatch(start_bg_processing());
        dispatch(request(userstruct));

        userService.registerResend(userstruct)
            .then(
                response => {
                  //console.log("userActions: response...",response);
                  //console.log("resp...",response);Response { type: "basic", url: "http://localhost:3000/auth/register", redirected: false, status: 500, ok: false, statusText: "Internal Server Error Occurred", headers: Headers, bodyUsed: false }
                    dispatch(confirmation_pending());
                    dispatch(popupsActions.brFlashPopupAdd("An email has been sent to your email address. Please click the confirmation link to complete registration. Be sure to check the spam folder."));
                    //history.push('/login');
                    //dispatch(alertActions.success("Registration Successful!"));
                    //dispatch(stop_bg_processing());
                },
                error => {
                  //console.log("userActions: error...",error);
                    dispatch(popupsActions.brFlashPopupAddError(error.statusText));
                    dispatch(failure(error));
                    //dispatch(alertActions.error(error));

                    //dispatch(stop_bg_processing());
                }
            );
    };

    //function start_bg_processing() { return { type: userConstants.BG_PROCESSING_ANIM_START, userstruct } }
    //function stop_bg_processing() { return { type: userConstants.BG_PROCESSING_ANIM_STOP, userstruct } }
    function request(useremail) { return { type: userConstants.REGISTER_RESEND_REQUEST, userstruct } }
    function confirmation_pending(useremail) { return { type: userConstants.REGISTER_CONFIRMATION_PENDING, userstruct } }
    function success(useremail) { return { type: userConstants.REGISTER_RESEND_SUCCESS, userstruct } }
    function failure(error) { return { type: userConstants.REGISTER_RESEND_FAILURE, error } }
}

function clear() {
    return dispatch => {
        dispatch(clear_auth());
        dispatch(clear_login());
    };

    function clear_auth() { return { type: userConstants.REGISTER_CLEAR} }
    function clear_login() { return { type: userConstants.LOGIN_CLEAR} }
}

/*function registerValidate(userstruct) {
    return dispatch => {
        var psw_len_err = true, cpsw_len_err = true, is_psw_matches = false;

        if (userstruct.password && userstruct.password.length > 0 && userstruct.password.length <= 10){
          psw_len_err = true;
        } else{
          psw_len_err = false;
        }

        if (userstruct.cpassword && userstruct.cpassword.length > 0 && userstruct.cpassword.length <= 10){
          cpsw_len_err = true;
        } else{
          cpsw_len_err = false;
        }

        if (userstruct.password == userstruct.cpassword){
          is_psw_matches = true;
        } else{
          is_psw_matches = false;
        }

        dispatch(set_validation(psw_len_err,cpsw_len_err,is_psw_matches,userstruct));
        console.log("registerValidate: exiting");


    };

    function set_validation(psw_len_err,cpsw_len_err,is_psw_matches,userstruct) {
      if (psw_len_err && cpsw_len_err && !is_psw_matches){
          return { type: userConstants.REGISTER_VALID_ERR_ALL, userstruct }
      }

      if (!psw_len_err && !cpsw_len_err && is_psw_matches){
          return { type: userConstants.REGISTER_VALID_ERR_NONE, userstruct}
      }

      if (psw_len_err && !cpsw_len_err && is_psw_matches){
          return { type: userConstants.REGISTER_VALID_ERR_PSWLEN, userstruct}
      }

      if (!psw_len_err && cpsw_len_err && is_psw_matches){
          return { type: userConstants.REGISTER_VALID_ERR_CPSWLEN, userstruct }
      }

      if (!psw_len_err && !cpsw_len_err && !is_psw_matches){
          return { type: userConstants.REGISTER_VALID_ERR_PSWMATCH, userstruct }
      }
    }
}*/
