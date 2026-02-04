import { userSettingsConstants } from '../constants/userSettingsConstants.js';
import { commonConstants } from '../../../common/constants/commonConstants.js';
import { history } from '../../../common/history/history.js';
import { userSettingsServices } from '../services/userSettingsServices.js';
import { progressActions } from '../../../common_components/progress/actions/progressActions.js';
import { popupsActions } from '../../../common_components/popups/actions/popupsActions.js';
import {userProfileActions} from '../../../profileapp/profile/actions/userProfileActions.js';

import brandConfig from "../../../../config/brandconfig.js";
import Cookies from 'universal-cookie';

export const userSettingsActions = {
	brSaveTheme
}

function brSaveTheme(uid,theme){
  return dispatch => {
    dispatch(progressActions.brProgressIncrement())
    userSettingsServices.brSaveTheme(uid,theme).then(
      response => {
                //dispatch(success(false));
                	dispatch(progressActions.brProgressDecrement());
                	dispatch(popupsActions.brFlashPopupAdd('Successfully Saved!'))
                	var cookies = new Cookies();
                	console.log(cookies.get('theme'));
                	dispatch(userProfileActions.brSetTheme (cookies.get('theme')))
                },
                error => {
                  //dispatch(failure(true));
                  dispatch(progressActions.brProgressDecrement());
                  dispatch(popupsActions.brFlashPopupAddError('Failure : '+error.statusText))
                },
    ).then(data=>{ console.log(data);})
  };
  //function success(response) { return { type: userProfileConstants.USER_PROFILE_IMAGE_IS_SET_FAILURE , response } }
}