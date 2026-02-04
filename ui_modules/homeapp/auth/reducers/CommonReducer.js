import { userConstants } from '../constants/UserConstants.js';

export function commonreducer(state = {}, action) {
  console.log('commonreducer reducer: action:',action,', state:',state);
  switch (action.type) {
    case userConstants.BG_PROCESSING_ANIM_START:
      return {
        bgProcessAnimFast: true
      };
    case userConstants.BG_PROCESSING_ANIM_STOP:
      return {
        bgProcessAnimFast: false
      };
    default:
      return state
  }
}
