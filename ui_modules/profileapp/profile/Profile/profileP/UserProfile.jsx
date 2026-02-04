import React from 'react';
import { connect } from 'react-redux';
import { BrowserRouter, Route, Link } from "react-browser-router";
import ReactDOM from 'react-dom';
import { UserProfileImage } from '../profileImg/UserProfileImage.jsx';
import { UserProfileBasicDetails } from '../profileBasicDetails/UserProfileBasicDetails.jsx';
import {userProfileActions} from '../../actions/userProfileActions.js';
import { withRouter } from 'react-router-dom';

import './styles/style.scss';

class UserProfile extends React.Component {
  constructor(props) {
    super(props);

    /*this.state = {
      useremail: '',
      password: '',
      cpassword: '',
      firstname: '',
      lastname: ''
    };*/
    this.userProfileDetailsRef  = null;
    this.userProfileImgWrapRef  = null;
    this.onResize               = this.onResize.bind(this);
    //this.getUserProfile         = this.getUserProfile.bind(this);
  }

  /*getUserProfile() {
    console.log("In UserProfile:getUserProfile() ... ");
    const {useremail, firstname, lastname} = this.state;
    const { dispatch } = this.props;

    if (true) {
      //console.log("NavBar Logout: handleLogout(), ");
      dispatch(userProfileActions.getUserProfile(useremail));
      //dispatch(alertActions.clear());
      //dispatch(userActions.clear());
    }
  }*/

  onResize(){
    //screen size check for mobile devices (using width)
    //var userProfileImgWrapRefBox = this.userProfileImgWrapRef.getBoundingClientRect();
    //this.userProfileDetailsRef.style.left = "67vh";//not working
    this.userProfileDetailsRef.style.paddingLeft = "68vh";
    //this.userProfileDetailsRef.style.paddingRight = "1vw";
    var userProfileDetailsRefBox = this.userProfileDetailsRef.getBoundingClientRect();
    this.userProfileDetailsRef.style.width = (window.innerWidth - userProfileDetailsRefBox.left )+"px";

    //this.userProfileDetailsRef.style.minWidth = (window.innerWidth - userProfileImgWrapRefBox.right - 0.01*window.innerWidth)+"px";
    //console.log("Inside onResize() of UserProfile():", userProfileImgWrapRefBox.width, window.innerWidth, userProfileImgWrapRefBox.right, window.innerWidth - userProfileImgWrapRefBox.right, this.userProfileDetailsRef.style.left);
  }

  componentDidMount(){
    //console.log("Inside componentDidMount() of UserProfile():");
    //screen size check for mobile devices (using width)
    //var userProfileImgWrapRefBox = this.userProfileImgWrapRef.getBoundingClientRect();
    //this.userProfileDetailsRef.style.left = (window.innerWidth - userProfileImgWrapRefBox.width)+"px";//not working
    this.userProfileDetailsRef.style.paddingLeft = "68vh";
    //this.userProfileDetailsRef.style.paddingRight = "1vw";
    var userProfileDetailsRefBox = this.userProfileDetailsRef.getBoundingClientRect();
    this.userProfileDetailsRef.style.width = (window.innerWidth - userProfileDetailsRefBox.left )+"px";
    //this.userProfileDetailsRef.style.minWidth = (window.innerWidth - userProfileImgWrapRefBox.right - 0.01*window.innerWidth)+"px";
    //console.log("Inside componentDidMount() of UserProfile():", window.innerWidth, userProfileImgWrapRefBox.right, window.innerWidth - userProfileImgWrapRefBox.right, this.userProfileDetailsRef.style.left);
    window.addEventListener('resize', this.onResize);
    //document.addEventListener('resize', this.onResize);
    //window.screen.addEventListener('resize', this.onResize);
    //this.userProfileImgWrapRef.addEventListener('resize', this.onResize);

  }

  componentWillUnmount(){
    window.removeEventListener('resize', this.onResize);
    //this.userProfileImgWrapRef.removeEventListener('resize', this.onResize);
    //document.removeEventListener('resize', this.onResize);

  }
  componentDidUpdate(){
    //this.getUserProfile();
  }

  render() {
    const { loggedIn } = this.props;
    //const { useremail, firstname, lastname } = this.state;

    return (
    loggedIn ?
      <div >
        <div className="user-profile-page-body-bg-style">
          <div className="common-flex-top user-profile-page-body-style">
            <div className="common-flex-row common-flex-center ">
              <div ref={(div) => { this.userProfileImgWrapRef = div; }} className="common-flex-top common-flex-row common-flex-center user-profile-page-image-wrapper">
              <UserProfileImage/>
              </div>
            </div>
            <div ref={(div) => { this.userProfileDetailsRef = div; }} className="common-flex-column user-profile-page-details-wrapper">
              <div className="common-flex-left ">
                <UserProfileBasicDetails/>
              </div>
              <div className="common-flex-top common-flex-column " style={{height: '0vh'}}>
                <div className="common-flex-left user-profile-page-feed-wrapper">
                </div>
              </div>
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

const connectedForm = withRouter(connect(mapStateToProps)(UserProfile));
export { connectedForm as UserProfile };
