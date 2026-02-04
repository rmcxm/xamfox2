import React from 'react';
import ReactDOM from 'react-dom';
import { connect} from 'react-redux';
import { BrowserRouter, Route, Link} from "react-browser-router";
import { NavBarL} from '../../../../homeapp/auth/homeP/NavBarL.jsx';
import { UserSettings } from './UserSettings.jsx';
import { Progress } from '../../../../common_components/progress/progress/Progress/Progress.jsx';
import { FlashPopups } from '../../../../common_components/popups/popups/FlashPopup/FlashPopups.jsx';
//import { ImageSelector } from '../../../../common_components/selectors/selectors/ImageSelector/ImageSelector.jsx';
//import { StartPageFooter } from '../../../../homeapp/auth/homeP/StartPageFooter.jsx';
import Cookies from 'universal-cookie';
import {userProfileActions} from '../../../../profileapp/profile/actions/userProfileActions.js';
import { progressActions } from '../../../../common_components/progress/actions/progressActions.js';

import { withRouter } from 'react-router-dom';
import "../../../../common/styles/themes/themes.scss";

class UserSettingsP extends React.Component {
  constructor(props) {
    super(props);
    const cookies = new Cookies();
    this.state = {
      theme: cookies.get('theme') || 'Default'
    };
    //console.log("isSecurity", this.props);
  
    this.userSettingsPRef = null;
    this.setTheme  = this.setTheme.bind(this);
  }

  componentDidMount(){
    const {dispatch} = this.props;
    const {theme} = this.state;
    dispatch(userProfileActions.brSetTheme(theme));
    this.setTheme(theme);

    
    dispatch(progressActions.brProgressClear());
  
  }

  componentDidUpdate(){
    const {theme} = this.props;
    this.setTheme(theme);
  }

  setTheme(theme){
    if (theme == 'Default'){
      /*if (this.userSettingsPRef && !this.userSettingsPRef.classList.contains('br-themes-default')) {
        this.userSettingsPRef.classList.toggle('br-themes-default');
      }
      else if(this.userSettingsPRef && this.userSettingsPRef.classList.contains('br-themes-default')){ //performance to check
        this.userSettingsPRef.classList.toggle('br-themes-default');
        this.userSettingsPRef.classList.toggle('br-themes-default');
      }*/
      if(this.userSettingsPRef && this.userSettingsPRef.classList.contains('br-themes-dark')){ //performance to check
        this.userSettingsPRef.classList.toggle('br-themes-dark');
        
      }
    }
    else if (theme == 'Dark'){
      if (this.userSettingsPRef && !this.userSettingsPRef.classList.contains('br-themes-dark')) {
        this.userSettingsPRef.classList.toggle('br-themes-dark');
      }
      else if(this.userSettingsPRef && this.userSettingsPRef.classList.contains('br-themes-dark')){ //performance to check
        this.userSettingsPRef.classList.toggle('br-themes-dark');
        this.userSettingsPRef.classList.toggle('br-themes-dark');
      }
    }
  }

  render() {
  const { loggedIn, theme, isSecurityView, isGeneralView, isNotificationsView } = this.props;
  //console.log("isSecurity", this.props);
  
    return (
    loggedIn ?
      <div>
      <div ref={(div) => { this.userSettingsPRef = div; }} >
        <div><NavBarL/></div>
        {isGeneralView && <div><UserSettings isGeneralView={isGeneralView}/></div>}
        {isSecurityView && <div><UserSettings isSecurityView={isSecurityView}/></div>}
        {isNotificationsView && <div><UserSettings isNotificationsView={isNotificationsView}/></div>}
        <div><Progress/></div>
        <div><FlashPopups/></div>

      </div>

      </div>
      :
      <div></div>
      );
  }
}

function mapStateToProps(state) {
    const { loggedIn } = state.authentication;
    const { popups } = state.popupsReducer;
    const { theme } = state.userProfileReducer;
    //const { isSecurity } = state.userSettingsReducer;

    return {
        loggedIn, popups, theme
    };
}

const connectedForm = withRouter(connect(mapStateToProps)(UserSettingsP));
export { connectedForm as UserSettingsP };
