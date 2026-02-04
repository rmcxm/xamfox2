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
//import '../../common/styles/common.scss';
import {
  NavBarL
} from '../homeP/NavBarL.jsx';

import {
  LoginForm
} from './LoginForm.jsx';

import {
  StartPageFooter
} from '../homeP/StartPageFooter.jsx';
import { FlashPopups } from '../../../common_components/popups/popups/FlashPopup/FlashPopups.jsx';


class LoginPage extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
  const { loggingIn, loggedIn, loginFailed } = this.props;

    return (
    loggedIn ? <DashBoardP/> :

      <div>

      <div><NavBarL/></div>
      <div><LoginForm/></div>
      <div><StartPageFooter/></div>
      <div><FlashPopups/></div>
</div>);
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

const connectedLoginPage = withRouter(connect(mapStateToProps)(LoginPage));
export {
  connectedLoginPage as LoginPage
};
