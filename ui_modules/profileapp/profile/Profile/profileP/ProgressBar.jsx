import React from 'react';
import {
  connect
} from 'react-redux';
import {
  BrowserRouter,
  Route,
  Link
} from "react-browser-router";
import { withRouter } from 'react-router-dom';
import './styles/style.scss';

class ProgressBar extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <div>
      <div className='progress-bar'>progress!</div>
      </div>
      );
  }
}

function mapStateToProps(state) {
    const { loggedIn } = state.authentication;
    const { message } = state.alert;

    return {
        loggedIn,
        message
    };
}

const connectedRegisterForm = withRouter(connect(mapStateToProps)(ProgressBar));
export { connectedRegisterForm as ProgressBar };
