import React from 'react';
import { IndexRoute } from 'react-router';
import { withRouter } from 'react-router-dom';
import { history } from '../../../common/history/history.js';
import { connect} from 'react-redux';
import { BrowserRouter, Route, Link} from "react-browser-router";
import { HashRouter } from 'react-router-dom'; //Solution to reload not working
import { userActions } from '../../../homeapp/auth/actions/UserActions.js';
//import {  HomePage as HomePage} from '../homeP/HomePage.jsx';
import '../../../common/styles/common.scss';
/*import { LoginPage } from '../loginP/LoginPage.jsx';
//import { LoginForgotPage } from '../loginP/LoginForgotPage.jsx';
//import { LoginForgotSetPswPage } from '../loginP/LoginForgotSetPswPage.jsx';
//import { RegisterPage } from '../registerP/RegisterPage.jsx';
//import { ResendEmailPage } from '../registerP/ResendEmailPage.jsx';
//import { About } from '../aboutP/About.jsx';
//import { Faqs } from '../faqsP/Faqs.jsx';*/
import { UserProfileP } from '../Profile/profileP/UserProfileP.jsx';
//import { AccountP } from '../../User/Accounts/accountP/AccountP.jsx';

class App extends React.Component {
  constructor(props) {
    super(props);
    const { dispatch } = this.props;
    //localStorage.clear();
    dispatch(userActions.sessAuth()); //For already authenticated session in browser
  };

  render() {
    return (
      <div>
      <Route exact path="/" component={UserProfileP} />
    </div>
    )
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

const connectedApp = withRouter(connect(mapStateToProps)(App));
//const unConnectedApp = withRouter(App);
export {
  connectedApp as App
};
