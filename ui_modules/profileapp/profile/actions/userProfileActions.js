import { userProfileConstants } from '../constants/userProfileConstants.js';
import { commonConstants } from '../../../common/constants/commonConstants.js';
import { history } from '../../../common/history/history.js';
import { userProfileServices } from '../services/userProfileServices.js';
import { progressActions } from '../../../common_components/progress/actions/progressActions.js';
import { popupsActions } from '../../../common_components/popups/actions/popupsActions.js';
import brandConfig from "../../../../config/brandconfig.js";
import Cookies from 'universal-cookie';
const cookies = new Cookies();
export const userProfileActions = {
  brGetUserBasicData, brGetUserProfileImage, isUserProfileImageSet, brSetTheme, brShowProfileImgContextMenu, brHideProfileImgContextMenu, brDelProfileImage, brSaveUserBasicData, brEditUserBasicData, brCancelUserBasicData, brSaveUserBasicDetails, brGetUserBasicDetails, brUserExpRendered, brUserEduRendered, brUserContribRendered, brUserProjRendered, brUserAchRendered, brUserProfileBasicDetailsEdit, brCancelUserBasicDetails
}

function brUserExpRendered(exp_rendered=true){
  return dispatch => {
    if (exp_rendered == true){
      dispatch(success(exp_rendered));
    }
    else if (exp_rendered == false){
      dispatch(failure(exp_rendered));
    }
  };
  function success(value) { return { type: userProfileConstants.USER_PROFILE_BASIC_DETAILS_EXPERIENCES_EDIT_RENDERED, value }}
  function failure(value) { return { type: userProfileConstants.USER_PROFILE_BASIC_DETAILS_EXPERIENCES_EDIT_NOTRENDERED, value }}
}
function brUserEduRendered(exp_rendered=true){
  return dispatch => {
    if (exp_rendered == true){
      dispatch(success(exp_rendered));
    }
    else if (exp_rendered == false){
      dispatch(failure(exp_rendered));
    }
  };
  function success(value) { return { type: userProfileConstants.USER_PROFILE_BASIC_DETAILS_EDUCATIONS_EDIT_RENDERED, value }}
  function failure(value) { return { type: userProfileConstants.USER_PROFILE_BASIC_DETAILS_EDUCATIONS_EDIT_NOTRENDERED, value }}
}
function brUserProjRendered(exp_rendered=true){
  return dispatch => {
    if (exp_rendered == true){
      dispatch(success(exp_rendered));
    }
    else if (exp_rendered == false){
      dispatch(failure(exp_rendered));
    }
  };
  function success(value) { return { type: userProfileConstants.USER_PROFILE_BASIC_DETAILS_PROJECTS_EDIT_RENDERED, value }}
  function failure(value) { return { type: userProfileConstants.USER_PROFILE_BASIC_DETAILS_PROJECTS_EDIT_NOTRENDERED, value }}
}
function brUserContribRendered(exp_rendered=true){
  return dispatch => {
    if (exp_rendered == true){
      dispatch(success(exp_rendered));
    }
    else if (exp_rendered == false){
      dispatch(failure(exp_rendered));
    }
  };
  function success(value) { return { type: userProfileConstants.USER_PROFILE_BASIC_DETAILS_CONTRIBUTIONS_EDIT_RENDERED, value }}
  function failure(value) { return { type: userProfileConstants.USER_PROFILE_BASIC_DETAILS_CONTRIBUTIONS_EDIT_NOTRENDERED, value }}
}
function brUserAchRendered(exp_rendered=true){
  return dispatch => {
    if (exp_rendered == true){
      dispatch(success(exp_rendered));
    }
    else if (exp_rendered == false){
      dispatch(failure(exp_rendered));
    }
  };
  function success(value) { return { type: userProfileConstants.USER_PROFILE_BASIC_DETAILS_ACHIEVEMENTS_EDIT_RENDERED, value }}
  function failure(value) { return { type: userProfileConstants.USER_PROFILE_BASIC_DETAILS_ACHIEVEMENTS_EDIT_NOTRENDERED, value }}
}


function brGetUserBasicDetails (uid){
  return dispatch => {
    dispatch(progressActions.brProgressIncrement())
    //dispatch(popupsActions.brFlashPopupAdd('hello, this is a popup '))
    userProfileServices.brGetUserBasicDetails(uid).then(
      response => {
        //dispatch(success(true));
        var rsptxt = response.text();
        //dispatch(popupsActions.brFlashPopupAdd('Success!'))
        dispatch(progressActions.brProgressDecrement());
        return rsptxt;
      },
      error => {
        //dispatch(failure(false));
        //dispatch(popupsActions.brFlashPopupAddError('Fetch Failed: '+error.statusText))
        dispatch(progressActions.brProgressDecrement());
      },
    ).then(data=>{
      //dispatch(success(true));
      //console.log(data.split(',')[0].split(':')[1]);
      console.log(data, JSON.parse(data));
      data = JSON.parse(data)
      dispatch(success(data));
      /*var firstname = '', lastname = '', sex = '', title = '', useremail = '', location = '';
      if (data){
        var len = data.split(',').length;
        for(var i=0; i<len; i++){
          if (data.split(',')[i].split(':').length > 0 && data.split(',')[i].split(':')[0].split('"').length > 1 && data.split(',')[i].split(':')[0].split('"')[1] == 'useremail' ){
            useremail = data.split(',')[i].split(':')[1].split('"')[1]
          }
          if (data.split(',')[i].split(':').length > 0 && data.split(',')[i].split(':')[0].split('"').length > 1 && data.split(',')[i].split(':')[0].split('"')[1] == 'firstname' ){
            firstname = data.split(',')[i].split(':')[1].split('"')[1]
          }
          if (data.split(',')[i].split(':').length > 0 && data.split(',')[i].split(':')[0].split('"').length > 1 && data.split(',')[i].split(':')[0].split('"')[1] == 'lastname' ){
            lastname = data.split(',')[i].split(':')[1].split('"')[1]
          }
          if (data.split(',')[i].split(':').length > 0 && data.split(',')[i].split(':')[0].split('"').length > 1 && data.split(',')[i].split(':')[0].split('"')[1] == 'sex' ){
            sex = data.split(',')[i].split(':')[1].split('"')[1]
          }
          if (data.split(',')[i].split(':').length > 0 && data.split(',')[i].split(':')[0].split('"').length > 1 && data.split(',')[i].split(':')[0].split('"')[1] == 'title' ){
            title = data.split(',')[i].split(':')[1].split('"')[1]
          }
          if (data.split(',')[i].split(':').length > 0 && data.split(',')[i].split(':')[0].split('"').length > 1 && data.split(',')[i].split(':')[0].split('"')[1] == 'location' ){
            location = data.split(',')[i].split(':')[1].split('"')[1]
          }
        }
      }

      var newData = {
        useremail: useremail,
        firstname: firstname,
        lastname: lastname,
        sex: sex,
        location: location,
        title: title
      }
      dispatch(success(newData));*/
    })
  };
  function success(data) { return { type: userProfileConstants.USER_PROFILE_BASIC_DETAILS_FETCH_SUCCESS, data } }

};
function brSaveUserBasicDetails(uid, summary, experiences, educations, contributions, projects, achievements){
  return dispatch => {
    dispatch(progressActions.brProgressIncrement())
    //dispatch(popupsActions.brFlashPopupAdd('hello, this is a popup '))
    userProfileServices.brSaveUserBasicDetails(uid, summary, experiences, educations, contributions, projects, achievements).then(
      response => {
        dispatch(success(true));
        dispatch(popupsActions.brFlashPopupAdd('Success!'))
        //userProfileServices.brSaveUserBasicData(uid, fname, lname, sex, location, title)
        dispatch(progressActions.brProgressDecrement());
        dispatch(brGetUserBasicDetails (uid));
      },
      error => {
        //dispatch(failure(false));
        dispatch(popupsActions.brFlashPopupAddError('Failure: '+error.statusText))
        dispatch(progressActions.brProgressDecrement());
      },
    ).then(data=>{ console.log(data);})
  };
  function success(value) { return { type: userProfileConstants.USER_PROFILE_BASIC_DETAILS_SET_SUCCESS, value }}
}
function brUserProfileBasicDetailsEdit(value){
  return dispatch => {
    dispatch(success(value));
  };
function success(value) { return { type: userProfileConstants.USER_PROFILE_BASIC_DETAILS_EDIT, value }}
}
function brCancelUserBasicDetails(value){
  return dispatch => {
    dispatch(success(value));
  };
function success(value) { return { type: userProfileConstants.USER_PROFILE_BASIC_DETAILS_EDIT_CANCEL, value }}
}




function brEditUserBasicData(value){
  return dispatch => {
    dispatch(success(value));
  };
function success(value) { return { type: userProfileConstants.USER_PROFILE_BASIC_DATA_EDIT, value }}
}
function brCancelUserBasicData(value){
  return dispatch => {
    dispatch(success(value));
  };
function success(value) { return { type: userProfileConstants.USER_PROFILE_BASIC_DATA_SAVE_SUCCESS, value }}
}

function brSaveUserBasicData(uid, fname, lname, sex, location, title){
  //console.log("In userProfileActions:brSaveUserBasicData() ... ", fname, lname, sex, location, title);
  return dispatch => {
    dispatch(progressActions.brProgressIncrement())
    //dispatch(popupsActions.brFlashPopupAdd('hello, this is a popup '))
    userProfileServices.brSaveUserBasicData(uid, fname, lname, sex, location, title).then(
      response => {
        dispatch(success(true));
        dispatch(popupsActions.brFlashPopupAdd('Success!'))
        //userProfileServices.brSaveUserBasicData(uid, fname, lname, sex, location, title)
        dispatch(progressActions.brProgressDecrement());
        dispatch(brGetUserBasicData (uid));
      },
      error => {
        //dispatch(failure(false));
        dispatch(popupsActions.brFlashPopupAddError('Failure: '+error.statusText))
        dispatch(progressActions.brProgressDecrement());
      },
    ).then(data=>{ console.log(data);})
  };
  function success(value) { return { type: userProfileConstants.USER_PROFILE_BASIC_DATA_SAVE_SUCCESS, value }}
}

function brShowProfileImgContextMenu(e, userProfileImgQuadRect){
  var value = {
    isShowImgContextMenu: true,
    ///cntxt_opacity: 0,
    cntxt_fx: 0,
    cntxt_fy: 0
  }
  //console.log(e);
  var w = userProfileImgQuadRect.width;
  var h = userProfileImgQuadRect.height;
  var x = e.clientX;
  var y = e.clientY - userProfileImgQuadRect.top + 2;
  var ww = window.width;
  var wh = window.height;
  var padx = 30;//can be corrected
  var pady = 20;
  var fx = x;
  var fy = y;
  var hitsRight = ( x + w >= ww - padx );
  var hitsBottom = ( y + h >= wh - pady );
  //var hitsRight = ( x + w >= ww );
  //var hitsBottom = ( y + h >= wh );

  if ( hitsRight ) {
      fx = ww - w - padx;
      //fx = ww - w;
  }

  if ( hitsBottom ) {
      fy = wh - h - pady;
      //fy = wh - h;
  }
  value.cntxt_fx = fx -1;
  value.cntxt_fy = fy -1;

  return dispatch => {
    //dispatch(popupsActions.brFlashPopupAdd('hello, you clicked context menu '))
    dispatch(success(value));
  };
  function success(value) { return { type: userProfileConstants.USER_PROFILE_IMAGE_SHOW_CONTXT_MENU, value }}
}

function brHideProfileImgContextMenu(e){
  return dispatch => {
    var value = {
      isShowImgContextMenu: false,
      //cntxt_opacity: 0,
      cntxt_fx: 0,
      cntxt_fy: 0
    }
    dispatch(success(value));
  };
  function success(value) { return { type: userProfileConstants.USER_PROFILE_IMAGE_HIDE_CONTXT_MENU, value }}
}

function isUserProfileImageSet(uid){
  return dispatch => {
    dispatch(progressActions.brProgressIncrement())
    //dispatch(popupsActions.brFlashPopupAdd('hello, this is a popup '))
    userProfileServices.isUserProfileImageSet(uid).then(
      response => {
                dispatch(success(true));
                dispatch(progressActions.brProgressDecrement());
                },
                error => {
                  dispatch(failure(false));
                  dispatch(progressActions.brProgressDecrement());
                },
    ).then(data=>{ console.log(data);})
  };
  function success(response) { return { type: userProfileConstants.USER_PROFILE_IMAGE_IS_SET_SUCCESS, response } }
  function failure(error) { return { type: userProfileConstants.USER_PROFILE_IMAGE_IS_SET_FAILURE, error } }
}

function brGetUserProfileImage(){
  return dispatch => {
    dispatch(progressActions.brProgressIncrement())
    dispatch(success(''))
    var imgsrcurl = brandConfig.domainURL + "/user/getProfileImage";
    dispatch(success(imgsrcurl))
    console.log(imgsrcurl);
    dispatch(progressActions.brProgressDecrement());
  };
  function success(response) { return { type: userProfileConstants.USER_PROFILE_IMAGE_FETCH_SUCCESS, response } }
  function failure(error) { return { type: userProfileConstants.USER_PROFILE_IMAGE_FETCH_FAILURE, error } }
}

function brDelProfileImage(url){
  return dispatch => {
    dispatch(progressActions.brProgressIncrement())
    //dispatch(popupsActions.brFlashPopupAdd('hello, this is a popup '))
    userProfileServices.brDelProfileImage(url).then(
      response => {
                dispatch(success(false));
                dispatch(progressActions.brProgressDecrement());
                dispatch(popupsActions.brFlashPopupAdd('Successfully Deleted!'))
                },
                error => {
                  //dispatch(failure(true));
                  dispatch(progressActions.brProgressDecrement());
                  dispatch(popupsActions.brFlashPopupAddError('Failure in deletion: '+error.statusText))
                },
    ).then(data=>{ console.log(data);})
  };
  function success(response) { return { type: userProfileConstants.USER_PROFILE_IMAGE_IS_SET_FAILURE , response } }
  //function failure(error) { return { type: userProfileConstants.USER_PROFILE_IMAGE_IS_SET_SUCCESS , error } }
}

function brSetTheme (theme){
  return dispatch => {
    if (theme == 'Default'){
      dispatch(brSetThemeDefault(theme));
    }
    else if (theme == 'Dark'){
      dispatch(brSetThemeDark(theme));
    }
  };
  function brSetThemeDefault(theme) { return { type: userProfileConstants.USER_PROFILE_SET_THEME_DEFAULT, theme } }
  function brSetThemeDark(theme) { return { type: userProfileConstants.USER_PROFILE_SET_THEME_DARK, theme } }
};


function brGetUserBasicData (uid){
  return dispatch => {
    dispatch(progressActions.brProgressIncrement())
    //dispatch(popupsActions.brFlashPopupAdd('hello, this is a popup '))
    userProfileServices.brGetUserBasicData(uid).then(
      response => {
        //dispatch(success(true));
        var rsptxt = response.text();
        //dispatch(popupsActions.brFlashPopupAdd('Success!'))
        dispatch(progressActions.brProgressDecrement());
        return rsptxt;
      },
      error => {
        //dispatch(failure(false));
        dispatch(popupsActions.brFlashPopupAddError('Fetch Failed: '+error.statusText))
        dispatch(progressActions.brProgressDecrement());
      },
    ).then(data=>{
      //dispatch(success(true));
      //console.log(data.split(',')[0].split(':')[1]);
      console.log(data);
      var firstname = '', lastname = '', sex = '', title = '', useremail = '', location = '';
      if (data){
        var len = data.split(',').length;
        for(var i=0; i<len; i++){
          if (data.split(',')[i].split(':').length > 0 && data.split(',')[i].split(':')[0].split('"').length > 1 && data.split(',')[i].split(':')[0].split('"')[1] == 'useremail' ){
            useremail = data.split(',')[i].split(':')[1].split('"')[1]
          }
          if (data.split(',')[i].split(':').length > 0 && data.split(',')[i].split(':')[0].split('"').length > 1 && data.split(',')[i].split(':')[0].split('"')[1] == 'firstname' ){
            firstname = data.split(',')[i].split(':')[1].split('"')[1]
          }
          if (data.split(',')[i].split(':').length > 0 && data.split(',')[i].split(':')[0].split('"').length > 1 && data.split(',')[i].split(':')[0].split('"')[1] == 'lastname' ){
            lastname = data.split(',')[i].split(':')[1].split('"')[1]
          }
          if (data.split(',')[i].split(':').length > 0 && data.split(',')[i].split(':')[0].split('"').length > 1 && data.split(',')[i].split(':')[0].split('"')[1] == 'sex' ){
            sex = data.split(',')[i].split(':')[1].split('"')[1]
          }
          if (data.split(',')[i].split(':').length > 0 && data.split(',')[i].split(':')[0].split('"').length > 1 && data.split(',')[i].split(':')[0].split('"')[1] == 'title' ){
            title = data.split(',')[i].split(':')[1].split('"')[1]
          }
          if (data.split(',')[i].split(':').length > 0 && data.split(',')[i].split(':')[0].split('"').length > 1 && data.split(',')[i].split(':')[0].split('"')[1] == 'location' ){
            location = data.split(',')[i].split(':')[1].split('"')[1]
          }
        }
      }

      var newData = {
        useremail: useremail,
        firstname: firstname,
        lastname: lastname,
        sex: sex,
        location: location,
        title: title
      }
      dispatch(success(newData));
    })
  };
  function success(data) { return { type: userProfileConstants.USER_PROFILE_BASIC_DATA_FETCH_SUCCESS, data } }

};
