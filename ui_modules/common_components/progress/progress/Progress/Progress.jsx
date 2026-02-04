import React from 'react';
import { connect } from 'react-redux';
import { BrowserRouter, Route, Link } from "react-browser-router";
import ReactDOM from 'react-dom';
import { withRouter } from 'react-router-dom';
import {progressActions} from '../../actions/progressActions.js';
import './styles/style.scss';
import {ProgressBar} from '../ProgressBar/ProgressBar.jsx';
import {ProgressSpinner} from '../ProgressSpinner/ProgressSpinner.jsx';

class Progress extends React.Component {
  constructor(props) {
    super(props);
  }

   componentDidMount(){
    console.log('here');
    const {dispatch} = this.props;
    dispatch(progressActions.brProgressClear());
   }

   componentDidUpdate(){
    console.log('here')
    var progressComp = ReactDOM.findDOMNode(this.refs.progressComp);
    const {dispatch, progressVisible, progressPercent} = this.props;
    if (!(progressVisible == 'true' && progressPercent == '100') && !(progressVisible == 'false' && progressPercent == '0')){
      //console.log('progress ', (progressVisible == 'false' && progressPercent == '0'), (progressVisible == 'true' && progressPercent == '100'), progressVisible, progressPercent);
      console.log('here')
      if (progressComp.classList.contains('br-progress-visibility-anim-fade-out')){
        //console.log('progress ');
        progressComp.classList.toggle('br-progress-visibility-anim-fade-out');
      }
      if (!progressComp.classList.contains('br-progress-visibility-anim-fade-in')){
        //console.log('progress ');
        progressComp.classList.toggle('br-progress-visibility-anim-fade-in');
      }

      setTimeout(function() { //Start the timer
      dispatch(progressActions.brProgressCleanup());
      }.bind(this), 25000)

    }
    else{
      console.log('progress ');

      if (progressComp.classList.contains('br-progress-visibility-anim-fade-in')){
        console.log('progress ');
        progressComp.classList.toggle('br-progress-visibility-anim-fade-in');
      }

      if (!progressComp.classList.contains('br-progress-visibility-anim-fade-out')){
        console.log('progress ');
        progressComp.classList.toggle('br-progress-visibility-anim-fade-out');
      }
      else{
        console.log('progress ');
        progressComp.classList.toggle('br-progress-visibility-anim-fade-out');
        progressComp.classList.toggle('br-progress-visibility-anim-fade-out');
      }


      setTimeout(function() { //Start the timer
      dispatch(progressActions.brProgressClear());
      }.bind(this), 2000)

    }

    /*setTimeout(function() { //Start the timer
    var progressComp = ReactDOM.findDOMNode(this.refs.progressComp);
    if (!progressComp.classList.contains('br-progress-visibility-anim-fade-out')){
      console.log('progress ');
      progressComp.classList.toggle('br-progress-visibility-anim-fade-out');
    }
    else{
      progressComp.classList.toggle('br-progress-visibility-anim-fade-out');
      progressComp.classList.toggle('br-progress-visibility-anim-fade-out');
    }
    //dispatch(progressActions.brProgressClear());
    }.bind(this), 25000)*/

  }

  render() {
  const { progressVisible, progressPercent } = this.props;
  var progressVisibleBool = true;
  if (progressVisible == 'false'){
    progressVisibleBool = false
  }
  console.log('progress ',progressVisibleBool);
    return (
      <div className="common-flex-top common-flex-row common-flex-center">
        <div ref="progressComp" className='br-progress-main '>
        { progressVisibleBool && 
          <div className="common-flex-top common-flex-row common-flex-center">
            <ProgressSpinner/>
            <ProgressBar/>
          </div>
        }
        </div>
      </div>
    );
  }
}

function mapStateToProps(state) {
    const { loggedIn } = state.authentication;
    //const { message } = state.alert;
    const { progressVisible, progressPercent } = state.progressReducer;
    return {
        loggedIn,
        progressVisible, progressPercent
    };
}

const connectedRegisterForm = withRouter(connect(mapStateToProps)(Progress));
export { connectedRegisterForm as Progress };
