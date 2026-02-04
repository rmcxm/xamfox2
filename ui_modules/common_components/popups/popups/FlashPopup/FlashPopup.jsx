import React from 'react';
import {connect} from 'react-redux';
import {BrowserRouter, Route, Link} from "react-browser-router";
import ReactDOM from 'react-dom';
import {withRouter} from 'react-router-dom';
import {popupsActions} from '../../actions/popupsActions.js';
import './styles/style.scss';
//import Draggable from 'react-draggable'; // 30kb overhead

class FlashPopup extends React.Component {
  constructor(props) {
    super(props);

    const { id, msg, fade_out, background } = this.props.popup;

    this.state = {
    id: id,
    msg: msg,
    fade_out: fade_out,
    background: background
    }

    this.compRefId = null;
    this.compRefIdRef = element => {
      this.compRefId = element;
    };



  }
  componentDidUpdate(){
    const { id, msg, y_pos, fade_out, height } = this.props.popup;
    //console.log('componentDidUpdate hereeeeee............');

    var compRefId = this.compRefId;
    var flashComp = ReactDOM.findDOMNode(this.compRefId);

      //console.log('componentDidUpdate hereeeeee............');
      if (!flashComp.classList.contains('br-popups-flash-popup-fade')){
        flashComp.classList.toggle('br-popups-flash-popup-fade');
      }

    /*if(fade_out){
    console.log('componentDidUpdate hereeeeee............');
      if (!flashComp.classList.contains('br-popups-flash-popup-fadeout2')){
        console.log('componentDidUpdate hereeeeee............');
        flashComp.classList.toggle('br-popups-flash-popup-fadeout2');
      }
      else{
      flashComp.classList.toggle('br-popups-flash-popup-fadeout2');
      flashComp.classList.toggle('br-popups-flash-popup-fadeout2');

      }
    }
    else{
    console.log('componentDidUpdate hereeeeee............');
      if (!flashComp.classList.contains('br-popups-flash-popup-fade')){
        flashComp.classList.toggle('br-popups-flash-popup-fade');
      }

    }*/
  }


  componentDidMount(){
    const { id, msg, fade_out, background } = this.props.popup;
    var compRefId = this.compRefId;
    var flashComp = ReactDOM.findDOMNode(this.compRefId);
    const {dispatch} = this.props;

    //console.log ('FlashPopup... compRefId:',  compRefId);

    //height = flashComp.clientHeight;
    //console.log ('FlashPopup... flashComp:',  flashComp, '...height:', height);

    this.setState(state => ({
      id, msg, fade_out, background
    }));
    //dispatch(popupsActions.brPopupUpdateHeight(id));
    /*if(!fade_out){
    setTimeout(function() { //Start the timer
      dispatch(popupsActions.brFlashPopupFadeOut(id));
      }.bind(this), 1000)
    }*/
    //dispatch(popupsActions.brFlashPopupFadeOut(id));
    dispatch(popupsActions.brFlashPopupRemove(id));
    /*if(fade_out){
    if (!flashComp.classList.contains('br-popups-flash-popup-fadeout2')){
      //console.log('flashComp hereeeeee............');
      flashComp.classList.toggle('br-popups-flash-popup-fadeout2');


      //delete this comp
      /*setTimeout(function() { //Start the timer
        //dispatch(popupsActions.brPopupRemove(id));
        }.bind(this), 10000)*/
    /*}
    }*/




  }
//    <Draggable  handle=".br-popups-flash-popup-main-container">
/*<div className='br-popups-flash-popup-close-button' >
  <button>close</button>
</div>*/
  render() {
    const { id, msg, fade_out, background } = this.props.popup;
    //console.log ('FlashPopup... popups:', this.props.popup,  id, msg, 'fadeout',fade_out);

    return (
      <div>

          <div ref={this.compRefIdRef} className='br-popups-flash-popup-main-container' style={{ background: background }}>
            <div className="common-flex-top common-flex-row common-flex-center">
              {msg}
            </div>

          </div>

      </div>
    );
  }
}

function mapStateToProps(state) {
    const { loggedIn } = state.authentication;
    //const { message } = state.alert;
    const { popups } = state.popupsReducer;
    return {
        loggedIn,
        popups
    };
}

const connectedComponent = withRouter(connect(mapStateToProps)(FlashPopup));
export { connectedComponent as FlashPopup };
