import React from 'react';
import {connect} from 'react-redux';
import {BrowserRouter, Route, Link} from "react-browser-router";
import ReactDOM from 'react-dom';
import {withRouter} from 'react-router-dom';
import {progressActions} from '../../actions/progressActions.js';
import './styles/style.scss';

class ProgressSpinner extends React.Component {
  constructor(props) {
    super(props);

  }

  render() {
    const { progressVisible, progressCount, progressMax, progressPercent, progressPercentStr } = this.props;

    return (
      <div>
        <div className='br-progress-spinner'>
          <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25"  viewBox="0 0 35 35" >
            <polygon points="0 12 2 10 7 15 10 12 5 7 12 0 14 2 9 7 12 10 17 5 24 12 22 14 17 9 14 12 19 17 12 24 10 22 15 17 12 14 7 19 "
              stroke="none" />
          </svg>
        </div>
      </div>
    );
  }
}

function mapStateToProps(state) {
    const { loggedIn } = state.authentication;
    //const { message } = state.alert;
    const { progressVisible, progressCount, progressMax, progressPercent, progressPercentStr } = state.progressReducer;
    return {
        loggedIn,
        progressVisible, progressCount, progressMax, progressPercent, progressPercentStr
    };
}

const connectedRegisterForm = withRouter(connect(mapStateToProps)(ProgressSpinner));
export { connectedRegisterForm as ProgressSpinner };
