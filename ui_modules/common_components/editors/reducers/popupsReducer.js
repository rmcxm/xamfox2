import { popupsConstants } from '../constants/popupsConstants.js';

export function popupsReducer(state = {}, action) {
  switch (action.type) {
    case popupsConstants.FLASH_POPUPS_ADD:
      //console.log('popupsReducer state: ',state.popups, 'action.msg:', action.msg);
      var maxid = 0;
      if (state.popups && state.popups.length){
        var len = state.popups.length; maxid = len-1;
        for (var i = 0; i < len; i++ ){
          if ( maxid < parseInt(state.popups[i].id) ){
            maxid = parseInt(state.popups[i].id)
          }
        }
        maxid++;
      }

      var newPopup = {
        id: maxid.toString(),
        msg: action.msg,
        fade_out: false,
        background: '#12303D'
      }

      if (state.popups && state.popups.length){
        return {
          popups: [newPopup, ...state.popups ].reverse()
        }
      }
      else{
        return {
          popups: [newPopup]
        }
      }

      case popupsConstants.FLASH_POPUPS_ADD_ERROR:
        //console.log('popupsReducer state: ',state.popups, 'action.msg:', action.msg);
        var maxid = 0;
        if (state.popups && state.popups.length){
          var len = state.popups.length; maxid = len-1;
          for (var i = 0; i < len; i++ ){
            if ( maxid < parseInt(state.popups[i].id) ){
              maxid = parseInt(state.popups[i].id)
            }
          }
          maxid++;
        }

        var newPopup = {
          id: maxid.toString(),
          msg: action.msg,
          fade_out: false,
          background: '#AF0A20'
        }

        if (state.popups && state.popups.length){
          return {
            popups: [newPopup, ...state.popups ].reverse()
          }
        }
        else{
          return {
            popups: [newPopup]
          }
        }

    case popupsConstants.FLASH_POPUPS_FADEOUT:
      //console.log('popupsReducer FLASH_POPUPS_FADEOUT state: ',state.popups, ' id:', action.id);
      var newState = state;
      if (!action.id){
        var leastid = 1000000;
        if (state.popups && state.popups.length){
          var len = state.popups.length
          for (var i = 0; i < len; i++ ){
            if ( leastid > parseInt(state.popups[i].id) ){
              leastid = parseInt(state.popups[i].id)
            }
          }
        }
        var id = leastid.toString();
      }
      else{
        var id = action.id
      }

      if (state.popups && state.popups.length){
        //const index = state.popups.findIndex(popup => popup.id == id)
        //console.log('index:', index);
        //console.log('popupsReducer FLASH_POPUPS_FADEOUT ...state.popups[index]: ',state.popups[index]);
        //newState.popups[index].fade_out = true; //newState.popups[index].msg = 'all done good job';

        var len = state.popups.length
        for (var i = 0; i < len; i++ ){
          if ( id == parseInt(state.popups[i].id) ){
            newState.popups[i].fade_out = true;
            //break;
          }
        }

      }/*return [
               ...state.popups.slice(0, index), // everything before current post
               {
                  ...state.popups[index],
                  fade_out: true,
               },
               ...state.popups.slice(index + 1), // everything after current post
            ]*/
            return {
              popups: newState.popups
            }
        //return newState;

    case popupsConstants.FLASH_POPUPS_REMOVE:
    if (action.id){
      var id = parseInt(action.id);
    }
    else{
      var leastid = 1000000;
      if (state.popups && state.popups.length){
        var len = state.popups.length
        for (var i = 0; i < len; i++ ){
          if ( leastid > parseInt(state.popups[i].id) ){
            leastid = parseInt(state.popups[i].id)
          }
        }
      }
      var id = leastid;
    }

    var newPopups = [];
    if (state.popups && state.popups.length){
      var len = state.popups.length, j=0;
      for (var i = 0; i < len; i++ ){
        if ( id != parseInt(state.popups[i].id) ){
          newPopups[j] = state.popups[i]; j++;
        }
      }
    }

    return {
      popups: newPopups.reverse()
    }



    default:
      return state
  }
}
