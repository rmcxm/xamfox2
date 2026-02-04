import { progressConstants } from '../constants/progressConstants.js';
//import { commonConstants } from '../../common/constants/commonConstants.js';
//import { history } from '../../common/history/history.js';
//import { progressServices } from '../services/progressServices.js';
//import Cookies from 'universal-cookie';
//const cookies = new Cookies();
//localStorage.setItem('myCat', 'Tom');
//localStorage.removeItem('myCat');

export const progressActions = {
  brProgressIncrement, brProgressDecrement, brProgressClear, brProgressCleanup
}

function brProgressIncrement(){
  var progressVisible = localStorage.getItem('progressVisible');
  var progressCount   = localStorage.getItem('progressCount');
  var progressMax     = localStorage.getItem('progressMax');
  var progressPercent = localStorage.getItem('progressPercent');

  if (progressVisible != true){ progressVisible = true }
  if ((typeof progressCount == 'undefined') || ( isNaN(progressCount)) ) { progressCount = 0 }
  if ((typeof progressMax == 'undefined') || ( isNaN(progressMax)) ){ progressMax = 0 }
  if ((typeof progressPercent == 'undefined') || ( isNaN(progressPercent)) ){ progressPercent = 0 }

  //console.log ('value of progress var :', progressVisible, progressCount, progressMax, progressPercent);

  progressCount   = parseInt(progressCount) + 1;
  progressMax     = parseInt(progressMax) + 2;
  progressPercent = ((progressCount)/progressMax)*100.0;

  //console.log ('value of progress var :', progressVisible, progressCount, progressMax, progressPercent);

  var progressState = {
    progressVisible: progressVisible,
    progressCount: progressCount,
    progressMax: progressMax,
    progressPercent: progressPercent
  }

  localStorage.setItem('progressVisible', progressVisible);
  localStorage.setItem('progressCount', progressCount);
  localStorage.setItem('progressMax', progressMax);
  localStorage.setItem('progressPercent', progressPercent);

  return dispatch => {
    dispatch(brIncrement(progressState));
  };
  function brIncrement(progressState) { return { type: progressConstants.PROGRESS_CONSTANTS_SET_VALUES, progressState} }
}

function brProgressDecrement(){
  var progressVisible = localStorage.getItem('progressVisible');
  var progressCount   = localStorage.getItem('progressCount');
  var progressMax     = localStorage.getItem('progressMax');
  var progressPercent = localStorage.getItem('progressPercent');

  if (typeof progressVisible == 'undefined') { progressVisible = true }
  if ((typeof progressCount == 'undefined') || ( isNaN(progressCount)) ) { progressCount = 1 }
  if ((typeof progressMax == 'undefined') || ( isNaN(progressMax)) ){ progressMax = 2 }
  if ((typeof progressPercent == 'undefined') || ( isNaN(progressPercent)) ){ progressPercent = 0 }

  //console.log ('value of progress var :', progressVisible, progressCount, progressMax, progressPercent);

  progressCount   = parseInt(progressCount) + 1;
  progressPercent = ((progressCount)/progressMax)*100.0;
  //if (progressVisible == true && progressCount == progressMax ){ progressVisible = false }
  //console.log ('value of progress var :', progressVisible, progressCount, progressMax, progressPercent);

  var progressState = {
    progressVisible: progressVisible,
    progressCount: progressCount,
    progressMax: progressMax,
    progressPercent: progressPercent
  }

  localStorage.setItem('progressVisible', progressVisible);
  localStorage.setItem('progressCount', progressCount);
  localStorage.setItem('progressMax', progressMax);
  localStorage.setItem('progressPercent', progressPercent);

  return dispatch => {
    dispatch(brDecrement(progressState));
  };
  function brDecrement(progressState) { return { type: progressConstants.PROGRESS_CONSTANTS_SET_VALUES, progressState } }
}

function brProgressClear(){
  localStorage.setItem('progressVisible', false);
  localStorage.setItem('progressCount', 0);
  localStorage.setItem('progressMax', 0);
  localStorage.setItem('progressPercent', 0);
  var progressVisible = localStorage.getItem('progressVisible');
  var progressCount   = localStorage.getItem('progressCount');
  var progressMax     = localStorage.getItem('progressMax');
  var progressPercent = localStorage.getItem('progressPercent');

  var progressState = {
    progressVisible: progressVisible,
    progressCount: progressCount,
    progressMax: progressMax,
    progressPercent: progressPercent
  }

  return dispatch => {
    dispatch(brClear(progressState));
  };
  function brClear(progressState) { return { type: progressConstants.PROGRESS_CONSTANTS_CLEAR, progressState } }
}

function brProgressCleanup(){
  localStorage.setItem('progressVisible', true);
  localStorage.setItem('progressCount', 0);
  localStorage.setItem('progressMax', 0);
  localStorage.setItem('progressPercent', 100);
  var progressVisible = localStorage.getItem('progressVisible');
  var progressCount   = localStorage.getItem('progressCount');
  var progressMax     = localStorage.getItem('progressMax');
  var progressPercent = localStorage.getItem('progressPercent');

  var progressState = {
    progressVisible: progressVisible,
    progressCount: progressCount,
    progressMax: progressMax,
    progressPercent: progressPercent
  }

  return dispatch => {
    dispatch(brClear(progressState));
  };
  function brClear(progressState) { return { type: progressConstants.PROGRESS_CONSTANTS_CLEAR, progressState } }
}
