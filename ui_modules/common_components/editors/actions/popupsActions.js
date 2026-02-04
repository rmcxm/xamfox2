import { popupsConstants } from '../constants/popupsConstants.js';

export const popupsActions = {
  brFlashPopupAdd, brFlashPopupFadeOut, brFlashPopupRemove, brFlashPopupAddError
}

function brFlashPopupAdd(msg='empty'){

  return dispatch => {
    dispatch(brAdd(msg));
  };
  function brAdd(msg) { return { type: popupsConstants.FLASH_POPUPS_ADD, msg} }
}

function brFlashPopupAddError(msg='empty'){

  return dispatch => {
    dispatch(brAdd(msg));
  };
  function brAdd(msg) { return { type: popupsConstants.FLASH_POPUPS_ADD_ERROR, msg} }
}

function brFlashPopupFadeOut(id=''){

  return dispatch => {
    dispatch(brFadeOut(id));
  };
  function brFadeOut(id) { return { type: popupsConstants.FLASH_POPUPS_FADEOUT, id} }
}

function brFlashPopupRemove(id=''){

  return dispatch => {
    setTimeout(function() { //Start the timer
      dispatch(brRemove(id));
    }.bind(this), 15000)

  };
  function brRemove(id) { return { type: popupsConstants.FLASH_POPUPS_REMOVE, id} }
}
