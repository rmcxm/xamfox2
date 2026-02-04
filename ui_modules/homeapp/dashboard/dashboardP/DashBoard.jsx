import React from 'react';
import {connect} from 'react-redux';
import {BrowserRouter,Route,Link} from "react-browser-router";
import ReactDOM from 'react-dom';
//import jQuery from 'jquery';
//import {userActions} from '../actions/UserActions.js';
//import { alertActions } from '../actions/alertActions.js';
import {StartPageFooter} from '../../auth/homeP/StartPageFooter.jsx';
import { FormWithConstraints, FieldFeedbacks, FieldFeedback } from 'react-form-with-constraints';
import { DisplayFields } from 'react-form-with-constraints-tools';
import './styles/style.scss';

class DashBoard extends React.Component {
  form: FormWithConstraints;
  password: HTMLInputElement;

  constructor(props) {
    super(props);

    this.state = {
        user: {
            useremail: '',
            password: '',
            cpassword: ''
        },
        submitted: false
    };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleReset = this.handleReset.bind(this);
  }

  handleChange(event) {
    const { name, value } = event.target;
    const { user } = this.state;
    const target = event.currentTarget;

    this.form.validateFields(target);
    this.setState( (state) => ({
        user: {
            ...user,
            [name]: value
        }
    }) );
  }

  handleSubmit(event) {
    event.preventDefault();
    this.form.validateFields();
    if (!this.form.isValid()) {
      alert('Invalid values!');
    } else{
      this.setState({ submitted: true });
      const { user } = this.state;
      const { dispatch } = this.props;
      if (user.useremail && user.password && user.cpassword) {
          dispatch(userActions.register(user));
      }
    }
  }

  handleReset(event) {
    event.preventDefault();
    var form_ = ReactDOM.findDOMNode(this.form);
    form_.reset();
    this.setState( (state) => ({
    user: {
        useremail: '',
        password: '',
        cpassword: ''
    },
    submitted: false
    }) );
    const { dispatch } = this.props;
    //dispatch(alertActions.clear());
    dispatch(userActions.clear());
  }


  render() {
    const { registeringNewUser, regConfirmtnPending, registrationFailed } = this.props;
    const { user, submitted } = this.state;

    return (
      <div >
        <div className="beta-comps-heading">Beta Components</div>








        <div></div>
      </div>
    );
  }
}


function mapStateToProps(state) {
    const { registeringNewUser, regConfirmtnPending, registrationFailed } = state.registration;
    //const { message } = state.alert;
    const { popups } = state.popupsReducer;

    return {
        registeringNewUser,
        regConfirmtnPending,
        registrationFailed,
        popups

    };
}

const connectedRegisterForm = connect(mapStateToProps)(DashBoard);
export { connectedRegisterForm as DashBoard };
