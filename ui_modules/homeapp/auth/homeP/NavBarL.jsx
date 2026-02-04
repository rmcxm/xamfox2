import React from 'react';
import ReactDOM from 'react-dom';
import { connect } from 'react-redux';
import { BrowserRouter, Route, Link } from "react-browser-router";
import { withRouter } from 'react-router-dom';
import Media from "react-media";
import { userActions } from '../actions/UserActions.js';
import { alertActions } from '../actions/alertActions.js';

import './styles/NavBar0.scss';
import brandConfig from "../../../../config/brandconfig.js";

class NavBarL extends React.Component {
  constructor(props) {
    super(props);
    this.navScrollDarkner   = this.navScrollDarkner.bind(this);
    this.handleLogout       = this.handleLogout.bind(this);
    this.navSetActiveStyle  = this.navSetActiveStyle.bind(this);
    this.navlinkAbout       = null;
    this.navlinkFaqs        = null;
    this.navlinkLogin       = null;
    this.navlinkSignup      = null;
    this.navlinkHome        = null;
    this.homeURL            = brandConfig.domainURL;
  }

  navScrollDarkner(){
    let supportPageOffset = window.pageXOffset !== undefined;
    let isCSS1Compat = ((document.compatMode || '') === 'CSS1Compat');
    let scroll = {
       x: supportPageOffset ? window.pageXOffset : isCSS1Compat ? document.documentElement.scrollLeft : document.body.scrollLeft,
       y: supportPageOffset ? window.pageYOffset : isCSS1Compat ? document.documentElement.scrollTop : document.body.scrollTop
    };
    var mainNavbarNode = ReactDOM.findDOMNode(this.refs.mainNavbar);
    if(scroll.y > 10){ // 3000px (arbitrary - put whatever point you need there.)
        if (!mainNavbarNode.classList.contains('main-nav-scrolled-bghard')){
          mainNavbarNode.classList.toggle('main-nav-scrolled-bghard');
        }
    }
    else{
      if (mainNavbarNode.classList.contains('main-nav-scrolled-bghard')){
        mainNavbarNode.classList.toggle('main-nav-scrolled-bghard');
      }
    }
  }

  navSetActiveStyle(){

    if (this.props.location.pathname == "/about"){
      if (this.navlinkAbout && !this.navlinkAbout.classList.contains('navlinkActive')){
        this.navlinkAbout.classList.toggle('navlinkActive');
      }
    }
    else{
      if (this.navlinkAbout && this.navlinkAbout.classList.contains('navlinkActive')){
        this.navlinkAbout.classList.toggle('navlinkActive');
      }
    }

    if (this.props.location.pathname == "/faqs"){
      if (this.navlinkFaqs && !this.navlinkFaqs.classList.contains('navlinkActive')){
        this.navlinkFaqs.classList.toggle('navlinkActive');
      }
    }
    else{
      if (this.navlinkFaqs && this.navlinkFaqs.classList.contains('navlinkActive')){
        this.navlinkFaqs.classList.toggle('navlinkActive');
      }
    }

    if (this.props.location.pathname == "/login" || this.props.location.pathname == "/forgot" || this.props.location.pathname == "/forgotsetpsw" ){
      if ( this.navlinkLogin && !this.navlinkLogin.classList.contains('navlinkActive')){
        this.navlinkLogin.classList.toggle('navlinkActive');
      }
    }
    else{
      if (this.navlinkLogin && this.navlinkLogin.classList.contains('navlinkActive')){
        this.navlinkLogin.classList.toggle('navlinkActive');
      }
    }

    if (this.props.location.pathname == "/signup" || this.props.location.pathname == "/resend"){
      if (this.navlinkSignup && !this.navlinkSignup.classList.contains('navlinkActive')){
        this.navlinkSignup.classList.toggle('navlinkActive');
      }
    }
    else{
      if (this.navlinkSignup && this.navlinkSignup.classList.contains('navlinkActive')){
        this.navlinkSignup.classList.toggle('navlinkActive');
      }
    }

    if (this.props.location.pathname == "/" && window.location.href.split('#')[0] == this.homeURL ){
      if (this.navlinkHome && !this.navlinkHome.classList.contains('navlinkActive')){
        this.navlinkHome.classList.toggle('navlinkActive');
      }
    }
    else{
      if (this.navlinkHome && this.navlinkHome.classList.contains('navlinkActive')){
        this.navlinkHome.classList.toggle('navlinkActive');
      }
    }

  }

  componentDidMount(){
    //window.addEventListener('scroll', this.navScrollDarkner);//ms
    //this.navScrollDarkner();
    this.navSetActiveStyle();
  }

  componentWillUnmount(){
    //window.removeEventListener('scroll', this.navScrollDarkner);
  }

  handleLogout(e) {
    e.preventDefault();
    const { dispatch, user } = this.props;
    if (user) {
        console.log("NavBar Logout: handleLogout(), ");
        dispatch(userActions.logout(user, this.props.history));
        dispatch(alertActions.clear());
        dispatch(userActions.clear());
      }
  }

  componentDidUpdate(){
    //this.navScrollDarkner();
    this.navSetActiveStyle();

  }

//<img alt="Menu" src="img/person-3x.svg" ></img>
//<img alt="Xamfox" src="logos/logo4transp25x25.png" ></img>

  render() {
    const { loggingIn, loggedIn, loginFailed, message, user} = this.props;
    //console.log("finding loca prop:",this);

    return (

    !loggedIn ?

    <div>
    <nav  ref="mainNavbar" >

      <Media query="(max-width: 799px)">
        {matches =>
          matches ? (
          <div className="navleft">
            <ul>
              <Link to="/"> <img alt="Xamfox" src="logos/logo4transp25x25.png" ></img> </Link>
            </ul>
          </div>
          ) : (
          <div className="navleft">
            <ul>
              <li ref={(li) => { this.navlinkAbout = li; }} ><Link to="/about" >about</Link></li>
              <li ref={(li) => { this.navlinkFaqs = li; }} ><Link to="/faqs">faqs</Link></li>
            </ul>
          </div>
          )
        }
      </Media>

      <Media query="(max-width: 799px)">
        {matches =>
          matches ? (
          <div></div>
          ) : (
          <div className="navcenter" >
            <ul>
              <Link to="/"> <div className="menu-icon-img">
              <svg xmlns="http://www.w3.org/2000/svg" width="25px" height="25px" >
              <polygon points="0.6 12.4 4 8.8 4.2 4.1 8.2 4.1 12.2 0.8 16 3.8 20.8 4.1 21 8.9 24.4 13.0 21.2 16.3 20.9 20.7 16.8 21.1 12.8 24.1 8.8 21.2 4.2 20.6 3.9 16.1"
                  stroke="none" />
              </svg>
              </div>
             </Link>
            </ul>
          </div>
          )
        }
      </Media>

      <Media query="(max-width: 799px)">
        {matches =>
          matches ? (
          <div className="navright" >
            <ul>
              <li><a href="#"><div className="menu-icon-img"><img alt="Menu" src="img/menu-3x-w.png" ></img></div></a>
              <ul>
                <li ref={(li) => { this.navlinkAbout = li; }}><Link to="/about">about</Link></li>
                <li ref={(li) => { this.navlinkFaqs = li; }}><Link to="/faqs">faqs</Link></li>
                <li ref={(li) => { this.navlinkSignup = li; }}><Link to="/signup">sign up</Link></li>
                <li ref={(li) => { this.navlinkLogin = li; }}><Link to="/login">login</Link></li>
              </ul>
              </li>
            </ul>
          </div>
          ) : (
          <div className="navright" >
            <ul>
              <li ref={(li) => { this.navlinkSignup = li; }}><Link to="/signup">sign up</Link></li>
              <li ref={(li) => { this.navlinkLogin = li; }}><Link to="/login">login</Link></li>
              <li className="li-brand-nav-search-box"><input type="search" placeholder="search" name="searchBox" aria-label="Search through site" id="navSearchBox" className="brand-nav-search-box"/></li>
            </ul>
          </div>
          )
        }
      </Media>

    </nav>
    </div>

     :

    <div>
    <nav  ref="mainNavbar" >

      <Media query="(max-width: 799px)">
        {matches =>
          matches ? (
          <div className="navleft">
            <ul>
            <a href={this.homeURL}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 8 8">
              <path d="M4 0l-4 3h1v4h2v-2h2v2h2v-4.03l1 .03-4-3z" />
            </svg>
            </a>
            </ul>
          </div>
          ) : (

          <div className="navleft">
            <ul>
            <li ref={(li) => { this.navlinkHome = li; }}>
              <a href={this.homeURL}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 8 8">
                <path d="M4 0l-4 3h1v4h2v-2h2v2h2v-4.03l1 .03-4-3z" />
              </svg>
              Home
              </a>
            </li>
            <li ><a href={this.homeURL}>Explore</a></li>
            </ul>
          </div>

          )
        }
      </Media>

      <Media query="(max-width: 799px)">
        {matches =>
          matches ? (
          <div></div>
          ) : (

          <div className="navcenter">
            <ul>
              <a href={this.homeURL}>
              <div className="menu-icon-img">
              <svg xmlns="http://www.w3.org/2000/svg" width="25px" height="25px" >
              <polygon points="0.6 12.4 4 8.8 4.2 4.1 8.2 4.1 12.2 0.8 16 3.8 20.8 4.1 21 8.9 24.4 13.0 21.2 16.3 20.9 20.7 16.8 21.1 12.8 24.1 8.8 21.2 4.2 20.6 3.9 16.1"
                  stroke="none" />
              </svg>
              </div>
              </a>
            </ul>
          </div>

          )
        }
      </Media>

      <Media query="(max-width: 799px)">
        {matches =>
          matches ? (
          <div className="navright">
            <ul>
              <li><a href="#"><div className="menu-icon-img"><img alt="Menu" src="img/menu-3x-w.png" ></img></div></a>
              <ul>
                <li ref={(li) => { this.navlinkHome = li; }}><a href={this.homeURL}>Home</a></li>
                <li><a href="/profile">Profile</a></li>
                <li><a href="/settings">Settings</a></li>
                <li><a href="#" onClick={this.handleLogout}>Logout</a></li>
              </ul>
              </li>
            </ul>
          </div>
          ) : (
          <div className="navright" >
            <ul>
              <li>
                <div className="menu-icon-img">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" viewBox="0 0 8 8">
                    <path d="M4 0c-1.1 0-2 1.12-2 2.5s.9 2.5 2 2.5 2-1.12 2-2.5-.9-2.5-2-2.5zm-2.09 5c-1.06.05-1.91.92-1.91 2v1h8v-1c0-1.08-.84-1.95-1.91-2-.54.61-1.28 1-2.09 1-.81 0-1.55-.39-2.09-1z" />
                  </svg>
                </div>
              <ul>
                <li><a href="/profile">Profile</a></li>
                <li><a href="/settings">Settings</a></li>
                <li><a href="#" onClick={this.handleLogout}>Logout</a></li>
              </ul>
              </li>
              <li className="li-brand-nav-search-box"><input type="search" placeholder="search" name="searchBox" aria-label="Search through site" id="navSearchBox" className="brand-nav-search-box"/>
              </li>
            </ul>
          </div>
          )
        }
      </Media>

    </nav>
    </div>
    )
  }
};

function mapStateToProps(state) {

    const {
      loggingIn, loggedIn, loginFailed, user
    } = state.authentication;
    return {
        loggingIn, loggedIn, loginFailed, user
    };
}

const connectedNavbar = withRouter(connect(mapStateToProps)(NavBarL));
export { connectedNavbar as NavBarL };
