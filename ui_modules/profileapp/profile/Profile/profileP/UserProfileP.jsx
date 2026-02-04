import React from 'react';
import ReactDOM from 'react-dom';
import { connect} from 'react-redux';
import { BrowserRouter, Route, Link} from "react-browser-router";
import { NavBarL} from '../../../../homeapp/auth/homeP/NavBarL.jsx';
import { UserProfile } from './UserProfile.jsx';
import { Progress } from '../../../../common_components/progress/progress/Progress/Progress.jsx';
import { FlashPopups } from '../../../../common_components/popups/popups/FlashPopup/FlashPopups.jsx';
import { ImageSelector } from '../../../../common_components/selectors/selectors/ImageSelector/ImageSelector.jsx';
import { StartPageFooter } from '../../../../homeapp/auth/homeP/StartPageFooter.jsx';
import Cookies from 'universal-cookie';
import {userProfileActions} from '../../actions/userProfileActions.js';
import { withRouter } from 'react-router-dom';
import "../../../../common/styles/themes/themes.scss";

class UserProfileP extends React.Component {
  constructor(props) {
    super(props);
    const cookies = new Cookies();
    this.state = {
      theme: cookies.get('theme') || 'Default'
    };
    this.userProfilePRef = null;
    this.setTheme  = this.setTheme.bind(this);
  }

  componentDidMount(){
    const {dispatch} = this.props;
    const {theme} = this.state;
    dispatch(userProfileActions.brSetTheme(theme));
    this.setTheme(theme);
  }

  componentDidUpdate(){
    const {theme} = this.props;
    this.setTheme(theme);
  }

  setTheme(theme){
    if (theme == 'Default'){
      /*if (this.userProfilePRef && !this.userProfilePRef.classList.contains('br-themes-default')) {
        this.userProfilePRef.classList.toggle('br-themes-default');
      }
      else if(this.userProfilePRef && this.userProfilePRef.classList.contains('br-themes-default')){ //performance to check
        this.userProfilePRef.classList.toggle('br-themes-default');
        this.userProfilePRef.classList.toggle('br-themes-default');
      }*/
      if(this.userProfilePRef && this.userProfilePRef.classList.contains('br-themes-dark')){ //performance to check
        this.userProfilePRef.classList.toggle('br-themes-dark');
      }
    }
    else if (theme == 'Dark'){
      if (this.userProfilePRef && !this.userProfilePRef.classList.contains('br-themes-dark')) {
        this.userProfilePRef.classList.toggle('br-themes-dark');
      }
      else if(this.userProfilePRef && this.userProfilePRef.classList.contains('br-themes-dark')){ //performance to check
        this.userProfilePRef.classList.toggle('br-themes-dark');
        this.userProfilePRef.classList.toggle('br-themes-dark');
      }
    }
  }

  render() {
  const { loggedIn, theme } = this.props;

    return (
    loggedIn ?
      <div>
      <div ref={(div) => { this.userProfilePRef = div; }} >
        <div><NavBarL/></div>
        <div><UserProfile/></div>
        <div><Progress/></div>
        <div><FlashPopups/></div>
        <div><ImageSelector/></div>
      </div>

      </div>
      :
      <div></div>
      );
  }
}

function mapStateToProps(state) {
    const { loggedIn } = state.authentication;
    //const { message } = state.alert;
    const { popups } = state.popupsReducer;
    const { theme } = state.userProfileReducer;

    return {
        loggedIn,
        popups, theme
    };
}

const connectedRegisterForm = withRouter(connect(mapStateToProps)(UserProfileP));
export { connectedRegisterForm as UserProfileP };
