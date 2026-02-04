import React from 'react';
import { connect } from 'react-redux';
import { BrowserRouter, Route, Link } from "react-browser-router";
import ReactDOM from 'react-dom';
import {userSettingsActions} from '../../actions/userSettingsActions.js';
import './styles/style.scss';
import { withRouter } from 'react-router-dom';
import Cookies from 'universal-cookie';
import {userProfileActions} from '../../../../profileapp/profile/actions/userProfileActions.js';

class UserSettingsGeneralOptions extends React.Component {
  constructor(props) {
    super(props);
    const cookies = new Cookies();
    this.state = {
      uid: cookies.get('UID') || '',
      theme: cookies.get('theme') || 'Default'
      
    };

    this.userSettingsGeneralOptTopDivRef      = null;
    this.userSettingsGeneralOptHeaderRef      = null;
    this.onResize                             = this.onResize.bind(this);
    this.handleThemeChange                    = this.handleThemeChange.bind(this);
  }

  handleThemeChange(e){
    const { name, value } = e.target;
    const { uid } = this.state;
    console.log(e, e.target, name, value);
    const { dispatch } = this.props;
    dispatch(userSettingsActions.brSaveTheme(uid, value));
    this.setState( (state) => ({
        ...state,
        theme: value
    }) );
  }

  onResize(){
    var bodyRect = document.body.getBoundingClientRect()
    /*if (bodyRect.width < window.innerWidth){
      document.body.style.width                                 = (window.innerWidth)+"px"
      this.userSettingsCntrlPWrapRef.style.width                = ( window.innerWidth * 0.15 ) + "px"
      this.userSettingsOptionsWrapRef.style.width        = ( window.innerWidth * 0.85 ) + "px"
    }*/
    if (bodyRect.height < window.innerHeight){
      //document.body.style.height                                = (window.innerHeight)+"px"
      //this.userSettingsCntrlPWrapRef.style.height               = ( window.innerHeight  ) + "px"
      this.userSettingsGeneralOptTopDivRef.style.minHeight    = ( window.innerHeight  ) + "px"
      this.userSettingsGeneralOptHeaderRef.style.minHeight    = ( 0.1*window.innerHeight  ) + "px"
    }
  }

  componentDidMount(){
    window.addEventListener('resize', this.onResize);
    //document.body.style.width = (window.innerWidth)+"px";
    //document.body.style.height = (window.innerHeight)+"px";
    var bodyRect = document.body.getBoundingClientRect()
    //this.userSettingsCntrlPWrapRef.style.width = ( bodyRect.width * 0.15 ) + "px"
    //this.userSettingsCntrlPWrapRef.style.height = ( bodyRect.height  ) + "px"
    //this.userSettingsCntrlPWrapRef.style.pa = ( bodyRect.height  ) + "px"
    //this.userSettingsOptionsWrapRef.style.width = ( bodyRect.width * 0.85 ) + "px"
    this.userSettingsGeneralOptTopDivRef.style.minHeight = ( 0.9*bodyRect.height  ) + "px"
    this.userSettingsGeneralOptHeaderRef.style.minHeight = ( 0.1*bodyRect.height  ) + "px"

    //const { dispatch } = this.props;
    //const { theme } = this.state;
    //console.log(theme)
    //dispatch(userProfileActions.brSetTheme(theme));

  }

  render() {
    const { loggedIn } = this.props;
    const { uid, theme } = this.state;
    //console.log(theme)

    return (
    loggedIn ?
      <div ref={(div) => { this.userSettingsGeneralOptTopDivRef = div; }}  style={{ width:'100%', height:'100%', paddingTop: '45px'}}>
      
        <div className='common-flex-top common-flex-column common-flex-center br-general-settings' style={{width: '100%', height:'100%'}}>
        
          <div className='common-flex-top common-flex-row common-flex-right' style={{width: '100%'}}>
            <div className=' common-flex-row common-flex-right br-general-settings-header-right' style={{alignSelf: 'right', alignItems: 'right', width: '100%'}}>
              <div className=' common-flex-row ' style={{alignSelf: 'right', alignItems: 'right', paddingRight: '1vw'}}>User ID: {uid}</div>
            </div>
          </div>
          <div className='common-flex-top common-flex-row common-flex-right' style={{width: '100%'}}>
            <div className=' common-flex-row common-flex-right br-general-settings-header-right' style={{alignSelf: 'right', alignItems: 'right', width: '100%'}}>
              <div className=' common-flex-row ' style={{alignSelf: 'right', alignItems: 'right', paddingRight: '1vw'}}>User Name: ___</div>
            </div>
          </div>

          <div ref={(div) => { this.userSettingsGeneralOptHeaderRef = div; }} className='common-flex-top common-flex-row  common-flex-left br-general-settings-header' style={{width: '100%'}}>
            <div  className='common-flex-top common-flex-row ' style={{width: '100%',marginLeft:'2vw'}}>General Settings</div>
          </div>
            
          <div className='common-flex-top common-flex-row common-flex-center br-general-settings-theme' style={{width: '100%', paddingTop: '30px'}}>
            <div className=' common-flex-row common-flex-right' style={{alignSelf: 'right', alignItems: 'right',width: '30%', marginRight:'2vw'}}>Select Theme</div>
            <div className='common-flex-top common-flex-row common-flex-left br-general-settings-theme-themes' style={{width: '70%'}}>
              <select name="theme" value={theme} onChange={this.handleThemeChange}>
                <option value="Default">Default</option>
                <option value="Dark">Dark</option>
              </select>
            </div>
          </div>
            
          <div className='common-flex-top common-flex-row common-flex-center br-general-settings-theme' style={{width: '100%', paddingTop: '30px'}}>
            <div className=' common-flex-row common-flex-right' style={{alignSelf: 'right', alignItems: 'right',width: '30%', marginRight:'2vw'}}>Setting 2</div>
            <div className='common-flex-top common-flex-row common-flex-left br-general-settings-theme-themes' style={{width: '70%'}}>
              Setting 2 values
              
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

const connectedForm = withRouter(connect(mapStateToProps)(UserSettingsGeneralOptions));
export { connectedForm as UserSettingsGeneralOptions };
