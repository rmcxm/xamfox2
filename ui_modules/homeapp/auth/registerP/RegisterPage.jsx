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
import { DashBoardP } from '../../dashboard/dashboardP/DashBoardP.jsx';
import {
  NavBarL
} from '../homeP/NavBarL.jsx';

import {
  RegisterForm
} from './RegisterForm.jsx';

import {
  StartPageFooter
} from '../homeP/StartPageFooter.jsx';
import { FlashPopups } from '../../../common_components/popups/popups/FlashPopup/FlashPopups.jsx';

class RegisterPage extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
  const {
    loggingIn, loggedIn, loginFailed
  } = this.props;

    return (
    loggedIn ? <DashBoardP/> :

      <div>

      <div><NavBarL/></div>
      <div><RegisterForm/></div>
      <div><StartPageFooter/></div>
      <div><FlashPopups/></div>
      </div>
      );
  }
}
function mapStateToProps(state) {
  const {
    loggingIn, loggedIn, loginFailed
  } = state.authentication;
  //const { message } = state.alert;

  return {
    loggingIn, loggedIn, loginFailed
  };
}
const connectedRegPage = withRouter(connect(mapStateToProps)(RegisterPage));
export {
  connectedRegPage as RegisterPage
};
