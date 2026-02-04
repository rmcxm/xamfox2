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
} from '../../../auth/homeP/NavBarL.jsx';
import {
  Account
} from './Account.jsx';
import {
  StartPageFooter
} from '../../../auth/homeP/StartPageFooter.jsx';

class AccountP extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <div>
      <div><NavBarL/></div>
      <div><Account/></div>
      <div><StartPageFooter/></div>
      </div>
      );
  }
}

export {
  AccountP as AccountP
};
