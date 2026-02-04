import React from 'react';
import {connect} from 'react-redux';
import {BrowserRouter, Route, Link} from "react-browser-router";
import ReactDOM from 'react-dom';
import {withRouter} from 'react-router-dom';
import {progressActions} from '../../actions/progressActions.js';
import './styles/style.scss';

class ProgressBar extends React.Component {
  constructor(props) {
    super(props);

  }

//{progressVisible} {progressCount} {progressMax} {progressPercent}

  render() {
    const { progressVisible, progressCount, progressMax, progressPercent, progressPercentStr } = this.props;

    return (
      <div>

            <div style={{ width: '150px' }}>
            <div className='br-progress-bar-line' style={{ width: '100%' }}>
            <div className='br-progress-bar-line-meter' style={{ width: progressPercentStr }}>

            </div>
            </div>
            </div>

      </div>
    );
  }
}

function mapStateToProps(state) {
    const { loggedIn } = state.authentication;
    const { message } = state.alert;
    const { progressVisible, progressCount, progressMax, progressPercent, progressPercentStr } = state.progressReducer;
    return {
        loggedIn,
        message, progressVisible, progressCount, progressMax, progressPercent, progressPercentStr
    };
}

const connectedRegisterForm = withRouter(connect(mapStateToProps)(ProgressBar));
export { connectedRegisterForm as ProgressBar };
