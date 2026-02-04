import React from 'react';
import { connect } from 'react-redux';
import { BrowserRouter, Route, Link } from "react-browser-router";
import ReactDOM from 'react-dom';
import { withRouter } from 'react-router-dom';
import './styles/style.scss';
import {UserSettingsCntrl} from '../settingsCntrl/UserSettingsCntrl.jsx';
import {UserSettingsGeneralOptions} from '../settingsOptions/UserSettingsGeneralOptions.jsx';
import {UserSettingsSecurityOptions} from '../settingsOptions/UserSettingsSecurityOptions.jsx';
import {UserSettingsNotificationsOptions} from '../settingsOptions/UserSettingsNotificationsOptions.jsx';

class UserSettings extends React.Component {

  constructor(props) {
    super(props);

    this.userSettingsOptionsWrapRef           = null;
    this.userSettingsCntrlPWrapRef            = null;
    this.onResize                             = this.onResize.bind(this);
  }

  onResize(){
    var bodyRect = document.body.getBoundingClientRect()
    //console.log(bodyRect,window.innerWidth,window.innerHeight)
    if (bodyRect.width < window.innerWidth){
      document.body.style.width                                 = (window.innerWidth)+"px"
      //var bodyRect2 = document.body.getBoundingClientRect(); console.log(bodyRect2);
      this.userSettingsCntrlPWrapRef.style.width                = ( window.innerWidth * 0.2 ) + "px"
      this.userSettingsOptionsWrapRef.style.width               = ( window.innerWidth - window.innerWidth * 0.2 ) + "px"
    }
    if (bodyRect.height < window.innerHeight){
      document.body.style.height                                = (window.innerHeight)+"px"
      //var bodyRect3 = document.body.getBoundingClientRect(); console.log(bodyRect3);
      this.userSettingsCntrlPWrapRef.style.height               = ( window.innerHeight  ) + "px"
      this.userSettingsOptionsWrapRef.style.minHeight           = ( window.innerHeight  ) + "px"
    }
  }

  componentDidMount(){
    window.addEventListener('resize', this.onResize);
    document.body.style.width = (window.innerWidth)+"px";
    document.body.style.height = (window.innerHeight)+"px";
    var bodyRect = document.body.getBoundingClientRect()
    this.userSettingsCntrlPWrapRef.style.width = ( bodyRect.width * 0.2 ) + "px"
    this.userSettingsCntrlPWrapRef.style.height = ( bodyRect.height  ) + "px"
    //this.userSettingsCntrlPWrapRef.style.pa = ( bodyRect.height  ) + "px"
    this.userSettingsOptionsWrapRef.style.width = ( bodyRect.width * 0.8 ) + "px"
    this.userSettingsOptionsWrapRef.style.minHeight = ( bodyRect.height  ) + "px"

  }

  componentWillUnmount(){
    window.removeEventListener('resize', this.onResize);
  }
  componentDidUpdate(){
  }

  render() {
    const { loggedIn , isSecurityView, isGeneralView, isNotificationsView } = this.props;
    //console.log("isSecurity", this.props);

    return (
    loggedIn ?
      <div >
        <div className="user-settings-page-body-bg-style">
          <div className="common-flex-top common-flex-row common-flex-center user-settings-page-body-style">

            <div className=" common-flex-column common-flex-left ">
              <div ref={(div) => { this.userSettingsCntrlPWrapRef = div; }} className="common-flex-top common-flex-column common-flex-center user-settings-page-controlp-wrapper">
                <UserSettingsCntrl/>
              </div>
            </div>

            <div ref={(div) => { this.userSettingsOptionsWrapRef = div; }} className="common-flex-column common-flex-left user-settings-page-options-wrapper">
              { isGeneralView && <UserSettingsGeneralOptions/> }
              { isSecurityView && <UserSettingsSecurityOptions/> }
              { isNotificationsView && <UserSettingsNotificationsOptions/> }
            </div>

          </div>
        </div>
      </div>
      : <div></div>
    );
  }
}

function mapStateToProps(state) {
    const { loggedIn } = state.authentication;
    return {
        loggedIn
    };
}

const connectedForm = withRouter(connect(mapStateToProps)(UserSettings));
export { connectedForm as UserSettings };
