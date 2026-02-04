import React from 'react';
import {connect} from 'react-redux';
import {BrowserRouter,Route,Link} from "react-browser-router";
import ReactDOM from 'react-dom';
import Cookies from 'universal-cookie';
import { withRouter } from 'react-router-dom';
import brandConfig from "../../../../../config/brandconfig.js";
import {userSettingsActions} from '../../actions/userSettingsActions.js';
import './styles/style.scss';

class UserSettingsCntrl extends React.Component {
  constructor(props) {
    super(props);
    const cookies = new Cookies();
    this.state = {
      uid: cookies.get('UID') || ''

    };

    this.userSettingsCntrlTopDivRef   = null;
    this.userSettingsCntrlRef         = null;
  }

  componentDidMount(){
    //window.addEventListener('resize', this.onResize);
    //document.body.style.width = (window.innerWidth)+"px";
    //document.body.style.height = (window.innerHeight)+"px";
    //var bodyRect = document.body.getBoundingClientRect()
    //this.userSettingsCntrlPWrapRef.style.width = ( bodyRect.width * 0.1 ) + "px"
    //this.userSettingsCntrlPWrapRef.style.height = ( bodyRect.height  ) + "px"
    //this.userSettingsCntrlPWrapRef.style.pa = ( bodyRect.height  ) + "px"
    //this.userSettingsOptionsWrapRef.style.width = ( bodyRect.width * 0.9 ) + "px"
    //this.userSettingsOptionsWrapRef.style.minHeight = ( bodyRect.height  ) + "px"
    //var settingCntrlBox = this.userSettingsCntrlRef.getBoundingClientRect();
    //this.userSettingsCntrlRef.style.fontSize = ( settingCntrlBox.width * 0.13 ) + "px"
    //console.log(this.userSettingsCntrlTopDivRef.getBoundingClientRect(),this.userSettingsCntrlRef.style);
    //this.userSettingsCntrlRef.style.cssText = this.userSettingsCntrlRef.style.cssText + " &:hover { font-size:" +  ( settingCntrlBox.width * 0.13 ) + "px"+ ":}"
    //console.log(this.userSettingsCntrlTopDivRef.getBoundingClientRect(),this.userSettingsCntrlRef.style);

  }



  render() {
    const { loggedIn } = this.props;
    //const { } = this.state;

    return (
    loggedIn ?
      <div ref={(div) => { this.userSettingsCntrlTopDivRef = div; }}  className="common-flex-top common-flex-row common-flex-center br-user-settings-cntrl-top-div" style={{ width:'100%',height:'100%',top:'0',overflow:'auto', paddingTop:'35px',paddingBottom:'1%'}}>
      <div className="common-flex-top common-flex-column common-flex-center br-user-settings-cntrl-next-top-div" style={{width:'100%',overflow:'auto',height:'100%'}}>
      <div ref={(div) => { this.userSettingsCntrlRef = div; }}  style={{width:'100%',top:'0'}} className="common-flex-column common-flex-center br-user-settings-cntrl">

          <div className="br-user-settings-cntrl-elem">
            <ul><Link to="/">General</Link></ul>
          </div>
          <div className="br-user-settings-cntrl-elem">
            <ul><Link to="/security">Security</Link></ul>
          </div>
          <div className="br-user-settings-cntrl-elem">
            <ul><Link to="/notifications">Notifications</Link></ul>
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

const connectedForm = withRouter(connect(mapStateToProps)(UserSettingsCntrl));
export { connectedForm as UserSettingsCntrl };
