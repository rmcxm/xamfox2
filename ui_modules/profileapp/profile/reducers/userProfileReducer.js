import { userProfileConstants } from '../constants/userProfileConstants.js';

export function userProfileReducer(state = {}, action) {
  switch (action.type) {


    case userProfileConstants.USER_PROFILE_IMAGE_FETCH_SUCCESS:
      console.log(action.response);
      return {
        ...state,
        profileimgsrc: action.response
      };

    case userProfileConstants.USER_PROFILE_IMAGE_FETCH_FAILURE:
      return {
        ...state,
        profileimgsrc: ''
      };
    case userProfileConstants.USER_PROFILE_IMAGE_IS_SET_SUCCESS:
      return {
        ...state,
        isProfileImageSet: true
      };
    case userProfileConstants.USER_PROFILE_IMAGE_IS_SET_FAILURE:
      return {
        ...state,
        isProfileImageSet: false
      };
    case userProfileConstants.USER_PROFILE_IMAGE_SHOW_CONTXT_MENU:
    return {
      ...state,
      isShowImgContextMenu: action.value.isShowImgContextMenu,
      cntxt_fx: action.value.cntxt_fx,
      cntxt_fy: action.value.cntxt_fy
    };
    case userProfileConstants.USER_PROFILE_IMAGE_HIDE_CONTXT_MENU:
    return {
      ...state,
      isShowImgContextMenu: action.value.isShowImgContextMenu,
      cntxt_fx: action.value.cntxt_fx,
      cntxt_fy: action.value.cntxt_fy
    };
    case userProfileConstants.USER_PROFILE_BASIC_DATA_FETCH_SUCCESS:
    return {
        ...state,
        useremail: action.data.useremail,
        firstname: action.data.firstname,
        lastname: action.data.lastname,
        sex_: action.data.sex,
        location_: action.data.location,
        title_: action.data.title,
        isEditProfile: false
      };
    case userProfileConstants.USER_PROFILE_BASIC_DATA_SAVE_SUCCESS:
    return {
        ...state,
        isEditProfile: false
      };
    case userProfileConstants.USER_PROFILE_BASIC_DATA_EDIT:
    return {
        ...state,
        isEditProfile: true
      };
    case userProfileConstants.USER_PROFILE_BASIC_DETAILS_FETCH_SUCCESS:
    console.log (action.data.educations, action.data.educations == null )
    return {
        ...state,
        summary_: action.data.summary,
        experiences_: action.data.experiences,
        educations_: action.data.educations,
        contributions_: action.data.contributions ,
        projects_: action.data.projects,
        achievements_: action.data.achievements
      };
    case userProfileConstants.USER_PROFILE_BASIC_DETAILS_SET_SUCCESS:
    return {
        ...state,
        isEditBasicDetails: false
      };
    case userProfileConstants.USER_PROFILE_BASIC_DETAILS_EDIT:
    return {
        ...state,
        isEditBasicDetails: true
      };
    case userProfileConstants.USER_PROFILE_BASIC_DETAILS_EDIT_CANCEL:
    return {
        ...state,
        isEditBasicDetails: false
      };

    case userProfileConstants.USER_PROFILE_BASIC_DETAILS_EXPERIENCES_EDIT_RENDERED:
    return {
        ...state,
        exp_edit_rendered: true
      };
    case userProfileConstants.USER_PROFILE_BASIC_DETAILS_EXPERIENCES_EDIT_NOTRENDERED:
    return {
        ...state,
        exp_edit_rendered: false
      };
    case userProfileConstants.USER_PROFILE_BASIC_DETAILS_EDUCATIONS_EDIT_RENDERED:
    return {
        ...state,
        edu_edit_rendered: true
      };
    case userProfileConstants.USER_PROFILE_BASIC_DETAILS_EDUCATIONS_EDIT_NOTRENDERED:
    return {
        ...state,
        edu_edit_rendered: false
      };
    case userProfileConstants.USER_PROFILE_BASIC_DETAILS_PROJECTS_EDIT_RENDERED:
    return {
        ...state,
        proj_edit_rendered: true
      };
    case userProfileConstants.USER_PROFILE_BASIC_DETAILS_PROJECTS_EDIT_NOTRENDERED:
    return {
        ...state,
        proj_edit_rendered: false
      };
    case userProfileConstants.USER_PROFILE_BASIC_DETAILS_CONTRIBUTIONS_EDIT_RENDERED:
    return {
        ...state,
        contrib_edit_rendered: true
      };
    case userProfileConstants.USER_PROFILE_BASIC_DETAILS_CONTRIBUTIONS_EDIT_NOTRENDERED:
    return {
        ...state,
        contrib_edit_rendered: false
      };
    case userProfileConstants.USER_PROFILE_BASIC_DETAILS_ACHIEVEMENTS_EDIT_RENDERED:
    return {
        ...state,
        ach_edit_rendered: true
      };
    case userProfileConstants.USER_PROFILE_BASIC_DETAILS_ACHIEVEMENTS_EDIT_NOTRENDERED:
    return {
        ...state,
        ach_edit_rendered: false
      };
    case userProfileConstants.USER_PROFILE_SET_THEME_DEFAULT:
    return {
        ...state,
        theme: action.theme,
      };
    case userProfileConstants.USER_PROFILE_SET_THEME_DARK:
    return {
        ...state,
        theme: action.theme,
      };

    default:
      return state
  }
}
