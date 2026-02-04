import { progressConstants } from '../constants/progressConstants.js';

export function progressReducer(state = {}, action) {
  switch (action.type) {
    case progressConstants.PROGRESS_CONSTANTS_SET_VALUES:
      var progressPercentStr = action.progressState.progressPercent+'%';
      //console.log ('value of progress var:', action.progressState.progressVisible, action.progressState.progressCount, action.progressState.progressMax, action.progressState.progressPercent, progressPercentStr);
      /*if (action.progressState.progressVisible != true){
        action.progressState.progressVisible = true
      }
      if (typeof action.progressState.progressCount == 'undefined'){ action.progressState.progressCount = 0 }
      if (typeof action.progressState.progressMax == 'undefined'){ action.progressState.progressMax = 0 }
      action.progressState.progressCount = action.progressState.progressCount+1;
      action.progressState.progressMax = action.progressState.progressMax+2;
      var progressPercent = ((action.progressState.progressCount)/action.progressState.progressMax)*100.0;*/
      return {
        progressVisible: action.progressState.progressVisible,
        progressCount: action.progressState.progressCount,
        progressMax: action.progressState.progressMax,
        progressPercent: action.progressState.progressPercent,
        progressPercentStr: progressPercentStr
      };

    case progressConstants.PROGRESS_CONSTANTS_CLEAR:
      //console.log ('value of progress var PROGRESS_CONSTANTS_CLEAR:', action.progressState.progressVisible, action.progressState.progressCount, action.progressState.progressMax, action.progressState.progressPercent);

      /*action.progressState.progressCount = action.progressState.progressCount+1;
      if (action.progressState.progressVisible == true && action.progressState.progressCount == action.progressState.progressMax){
        action.progressState.progressVisible = false
      }
      var progressPercent = ((action.progressState.progressCount)/action.progressState.progressMax)*100.0;*/
      var progressPercentStr = action.progressState.progressPercent+'%';
      return {
        progressVisible: action.progressState.progressVisible,
        progressCount: action.progressState.progressCount,
        progressMax: action.progressState.progressMax,
        progressPercent: action.progressState.progressPercent,
        progressPercentStr: progressPercentStr
      };

    default:
      return state
  }
}
