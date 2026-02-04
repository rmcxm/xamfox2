import { imageSelectorConstants } from '../constants/imageSelectorConstants.js';

export function imageSelectorReducer(state = {}, action) {
  switch (action.type) {
    case imageSelectorConstants.IMAGE_SELECTOR_SET_VISIBILITY:
    return {
      ...state,
      visibility: action.value.visibility,
      postUrl: action.value.postUrl
    }

    default:
      return state
  }
}
