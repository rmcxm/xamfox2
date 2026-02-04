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
//import {FormWithConstraints, FieldFeedbacks, FieldFeedback} from 'react-form-with-constraints';
//import {DisplayFields} from 'react-form-with-constraints-tools';
import {userProfileActions} from '../../actions/userProfileActions.js';
import './styles/style.scss';

class UserProfileBasicDetails extends React.Component {
  //form: FormWithConstraints;
  //password: HTMLInputElement;

  constructor(props) {
    super(props);

    this.state = {
      useremail: '',
      password: '',
      cpassword: '',
      firstname: '',
      lastname: ''
    };

    this.getUserProfileImage = this.getUserProfileImage.bind(this);
  }

  handleChange(event) {
    const { name, value } = event.target;
    const target = event.currentTarget;
    this.setState( (state) => ({[name]: value}) );
  }

  getUserProfileImage() {
    console.log("In UserProfileImage:getUserProfileImage() ... ");
    const {useremail} = this.state;
    const { dispatch } = this.props;

    if (true) {
      //console.log("NavBar Logout: handleLogout(), ");
      //dispatch(userProfileActions.getUserProfileImage(useremail));
      //dispatch(alertActions.clear());
      //dispatch(userActions.clear());
    }
  }

  componentDidMount(){
    this.getUserProfileImage();
  }

  componentWillUnmount(){
  }

  componentDidUpdate(){
    //this.getUserProfileImage();
  }

  render() {
    const { loggedIn, message } = this.props;
    const { useremail } = this.state;

    return (
    loggedIn ?
      <div>
        <div className='user-profile-details-quadrant'>

          User Profile Details Component


        </div>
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

const connectedRegisterForm = connect(mapStateToProps)(UserProfileBasicDetails);
export { connectedRegisterForm as UserProfileBasicDetails };
