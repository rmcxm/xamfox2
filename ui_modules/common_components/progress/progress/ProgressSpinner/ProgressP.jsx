import React from 'react';
import {
  connect
} from 'react-redux';
import {
  BrowserRouter,
  Route,
  Link
} from "react-browser-router";
import {
  NavBarL
} from '../../../../homeapp/auth/homeP/NavBarL.jsx';
import {
  UserProfile
} from './UserProfile.jsx';
import { withRouter } from 'react-router-dom';

class UserProfileP extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <div>
      <div><NavBarL/></div>
      <div><UserProfile/></div>
      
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

const connectedRegisterForm = withRouter(connect(mapStateToProps)(UserProfileP));
export { connectedRegisterForm as UserProfileP };
