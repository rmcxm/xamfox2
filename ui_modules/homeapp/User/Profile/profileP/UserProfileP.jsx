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
  UserProfile
} from './UserProfile.jsx';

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

export {
  UserProfileP as UserProfileP
};
