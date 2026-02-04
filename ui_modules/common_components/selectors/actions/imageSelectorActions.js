import { imageSelectorConstants } from '../constants/imageSelectorConstants.js';
import { popupsActions } from '../../../common_components/popups/actions/popupsActions.js';
import { progressActions } from '../../../common_components/progress/actions/progressActions.js';
import { imageSelectorServices } from '../services/imageSelectorServices.js';

export const imageSelectorActions = {
  brImageSelectorSetVisibility, brImageSelectorUpload
}
function brImageSelectorSetVisibility(visibility=true,url){
  //console.log(url);
  var value = {
    visibility: visibility,
    postUrl: url
  }
  return dispatch => {
    if (visibility == true){
      dispatch(brShow(value));
    }
    else{
      setTimeout(function() { //Start the timer
        dispatch(brShow(value));
      }.bind(this), 3000)
    }
  };
  function brShow(value) { return { type: imageSelectorConstants.IMAGE_SELECTOR_SET_VISIBILITY, value} }
}

function brImageSelectorUpload(isImgCropped, postUrl, blob){
  return dispatch => {
    dispatch(progressActions.brProgressIncrement())
    if (isImgCropped){
      //console.log('blob:',blob);
      imageSelectorServices.uploadImage(postUrl, blob).then(
        response => {
          dispatch(popupsActions.brFlashPopupAdd('Image uploaded successfully.'))
          dispatch(progressActions.brProgressDecrement());
          
          },
          error => {
            dispatch(popupsActions.brFlashPopupAddError('Image upload failure: '+error.statusText))
            dispatch(progressActions.brProgressDecrement());
          },
      )
    }
    else{
      dispatch(popupsActions.brFlashPopupAddError('Image has not been cropped yet.'))
      dispatch(progressActions.brProgressDecrement());
    }
  };
}
