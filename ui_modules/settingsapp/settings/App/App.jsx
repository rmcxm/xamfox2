import React from 'react';
import { IndexRoute } from 'react-router';
import { withRouter } from 'react-router-dom';
import { history } from '../../../common/history/history.js';
import { connect } from 'react-redux';
import { BrowserRouter, Route, Link} from "react-browser-router";
import { HashRouter } from 'react-router-dom'; //Solution to reload not working
import { userActions } from '../../../homeapp/auth/actions/UserActions.js';
import '../../../common/styles/common.scss';
import { UserSettingsP } from '../settings/settingsP/UserSettingsP.jsx';
//import { UserSettingsSecurityP } from '../settings/settingsP/UserSettingsSecurityP.jsx';
//import { UserSettingsNotificationsP } from '../settings/settingsP/UserSettingsNotificationsP.jsx';

class App extends React.Component {
  constructor(props) {
    super(props);
    const { dispatch } = this.props;
    dispatch(userActions.sessAuth()); //For already authenticated session in browser
  };

  render() {
  //console.log(this.props);

    return (
    <div>
      <Route exact path="/" render={(props) => <UserSettingsP isGeneralView={true} {...props} />} />
      <Route path="/security" render={(props) => <UserSettingsP isSecurityView={true} {...props}  />} />
      <Route path="/notifications" render={(props) => <UserSettingsP {...props} isNotificationsView={true} />} />
    </div>
    )
  }
}
//<Route path="/security" component={UserSettingsSecurityP} />
//<Route path="/notifications" component={UserSettingsNotificationsP} />

function mapStateToProps(state) {
  const { loggingIn, loggedIn, loginFailed } = state.authentication;

  return {
    loggingIn, loggedIn, loginFailed
  };
}

const connectedApp = withRouter(connect(mapStateToProps)(App));
export {
  connectedApp as App
};
