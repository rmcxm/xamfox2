import React from 'react';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import {
    BrowserRouter,
    Route,
    Link
} from "react-browser-router";
import Cookies from 'universal-cookie';
const cookies = new Cookies();

import '../../../common/styles/common.scss';

import { NavBarL } from './NavBarL.jsx';

import { StartPageBody0 } from './StartPageBody0.jsx';
//import { StartPageFooter } from './StartPageFooter.jsx';

import { DashBoardP } from '../../dashboard/dashboardP/DashBoardP.jsx';

import { history } from '../../../common/history/history.js';
import { Progress } from '../../../common_components/progress/progress/Progress/Progress.jsx';
import { FlashPopups } from '../../../common_components/popups/popups/FlashPopup/FlashPopups.jsx';

import { progressActions } from '../../../common_components/progress/actions/progressActions.js';

/*Has to be loaded via router when other its a new user*/

class HomePage extends React.Component {
  constructor(props) {
    super(props);
  }

  componentDidMount(){
    const {progressVisible, progressPercent} = this.props;
    console.log('remounted ',progressVisible, progressPercent, progressVisible==false,progressVisible == 'false' )
    const {dispatch} = this.props;
    dispatch(progressActions.brProgressClear());
  }


render() {
const {
  loggingIn, loggedIn, loginFailed, popups
} = this.props;

  return (
    loggedIn ? <DashBoardP/> :

    <div>
      <NavBarL/>
      <StartPageBody0/>
      <div><Progress/></div>
      <div><FlashPopups/></div>
    </div>
  )
}
}

function mapStateToProps(state) {
  const {
    loggingIn, loggedIn, loginFailed
  } = state.authentication;
  //const { message } = state.alert;
  const { popups } = state.popupsReducer;
  const { progressVisible, progressCount, progressMax, progressPercent } = state.progressReducer;

  return {
    loggingIn, loggedIn, loginFailed, popups, progressVisible, progressCount, progressMax, progressPercent
  };
}
const ConnectedApp =  withRouter(connect(mapStateToProps)(HomePage));
export { ConnectedApp as HomePage };
