import { userProfileConstants } from '../constants/userProfileConstants.js';
import { commonConstants } from '../../common/constants/commonConstants.js';
import { history } from '../../common/history/history.js';
import { userProfileServices } from '../services/userProfileServices.js';
//import { alertActions } from './alertActions.js';
//import { withCookies, Cookies } from 'react-cookie';
import Cookies from 'universal-cookie';
const cookies = new Cookies();
export const userProfileActions = {
  getUserProfile
}

function getUserProfile (useremail){

  return dispatch => {
    dispatch(start_bg_processing(useremail));
    userProfileServices.getUserProfile().then(
      response => {
                    dispatch(success(response));
                    var rsptxt = response.text();
                    console.log('in userProfleActions, response... ', rsptxt);
                    //console.log(rsptxt[[PromiseValue]]);
                    //console.log(rsptxt.substr(10, 20));
                    //console.log(rsptxt.toString().substr(10, 20));
                    dispatch(stop_bg_processing(useremail));
                    return rsptxt;
                },

                error => {
                  dispatch(stop_bg_processing(useremail));
                },

    ).then(data=>{ console.log(data);}) // this

  };
  function start_bg_processing(useremail) { return { type: commonConstants.BG_PROCESSING_ANIM_START, useremail } }
  function stop_bg_processing(useremail) { return { type: commonConstants.BG_PROCESSING_ANIM_STOP, useremail } }
  function success(useremail) { return { type: userProfileConstants.USER_PROFILE_FETCH_SUCCESS, useremail } }
  function failure(error) { return { type: userProfileConstants.USER_PROFILE_FETCH_FAILURE, error } }
};
