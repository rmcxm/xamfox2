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
} from '../../auth/homeP/NavBarL.jsx';

import {
  DashBoard
} from './DashBoard.jsx';

import {
  StartPageFooter
} from '../../auth/homeP/StartPageFooter.jsx';
import { Progress } from '../../../common_components/progress/progress/Progress/Progress.jsx';
import { FlashPopups } from '../../../common_components/popups/popups/FlashPopup/FlashPopups.jsx';

class DashBoardP extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <div>

      <div><NavBarL/></div>
      <div><DashBoard/></div>
      <div><Progress/></div>
      <div><FlashPopups/></div>

      </div>
      );
  }
}

function mapStateToProps(state) {
    //const { registeringNewUser, regConfirmtnPending, registrationFailed } = state.registration;
    //const { message } = state.alert;
    const { popups } = state.popupsReducer;

    return {

        popups

    };
}

/*export {
  DashBoardP as DashBoardP
};*/
const connectedForm = connect(mapStateToProps)(DashBoardP);
export { connectedForm as DashBoardP };
