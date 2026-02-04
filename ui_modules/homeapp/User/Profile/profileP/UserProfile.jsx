import React from 'react';
import {
  connect
} from 'react-redux';
import {
  BrowserRouter,
  Route,
  Link
} from "react-browser-router";
import ReactDOM from 'react-dom';
import jQuery from 'jquery';
import { FormWithConstraints, FieldFeedbacks, FieldFeedback } from 'react-form-with-constraints';
import { DisplayFields } from 'react-form-with-constraints-tools';
import { UserProfileImage } from '../profileImg/UserProfileImage.jsx';
import { UserProfileBasicDetails } from '../profileBasicDetails/UserProfileBasicDetails.jsx';
import { StartPageFooter } from '../../../auth/homeP/StartPageFooter.jsx';
import {userProfileActions} from '../../actions/userProfileActions.js';

import './styles/style.scss';

class UserProfile extends React.Component {
  form: FormWithConstraints;
  password: HTMLInputElement;

  constructor(props) {
    super(props);

    this.state = {
      useremail: '',
      password: '',
      cpassword: '',
      firstname: '',
      lastname: ''
    };

    this.getUserProfile = this.getUserProfile.bind(this);
  }

  handleChange(event) {
    const { name, value } = event.target;
    const target = event.currentTarget;
    this.setState( (state) => ({[name]: value}) );
  }

  getUserProfile() {
    console.log("In UserProfile:getUserProfile() ... ");
    const {useremail, firstname, lastname} = this.state;
    const { dispatch } = this.props;

    if (true) {
      //console.log("NavBar Logout: handleLogout(), ");
      dispatch(userProfileActions.getUserProfile(useremail));
      //dispatch(alertActions.clear());
      //dispatch(userActions.clear());
    }
  }

  componentDidMount(){
    console.log("Inside componentDidMount() of UserProfile():");
    /*setTimeout( function(this) {
    this.getUserProfile();
    } , 10000);*/
  }
  componentWillUnmount(){
  }
  componentDidUpdate(){
    //this.getUserProfile();
  }

  render() {
    const { loggedIn, message } = this.props;
    const { useremail, firstname, lastname } = this.state;

    return (
    loggedIn ?
      <div >
      <div className="user-profile-page-body-bg-style">
      <div className="common-flex-top user-profile-page-body-style">
      <div className="common-flex-column user-profile-page-image-wrapper">
      <div className="common-flex-left ">
      <UserProfileImage/></div></div>
      <div className="common-flex-column user-profile-page-details-wrapper">
      <div className="common-flex-left ">
      <UserProfileBasicDetails/></div>

      <div className="common-flex-top common-flex-column ">
      <div className="common-flex-left user-profile-page-feed-wrapper">
      UserProfileFeed Component</div></div>

      </div>
      </div></div>




      <div><StartPageFooter/></div>
      </div>

      : <div></div>
    );
  }
}


function mapStateToProps(state) {
    const { loggedIn } = state.authentication;
    const { message } = state.alert;

    return {
        loggedIn,
        message
    };
}

const connectedRegisterForm = connect(mapStateToProps)(UserProfile);
export { connectedRegisterForm as UserProfile };
