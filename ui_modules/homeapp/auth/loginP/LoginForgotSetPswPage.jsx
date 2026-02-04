import React from 'react';
import ReactDOM from 'react-dom';
import {
  connect
} from 'react-redux';
import {
  BrowserRouter,
  Route,
  Link
} from "react-browser-router";
import Media from "react-media";
//import jQuery from 'jquery';
import { withRouter } from 'react-router-dom';
import { DashBoardP } from '../../dashboard/dashboardP/DashBoardP.jsx';
import { FormWithConstraints, FieldFeedbacks, FieldFeedback } from 'react-form-with-constraints';
import { DisplayFields } from 'react-form-with-constraints-tools';

import {
  userActions
} from '../actions/UserActions.js';
import {
  NavBarL
} from '../homeP/NavBarL.jsx';
import {
  StartPageFooter
} from '../homeP/StartPageFooter.jsx';

import { alertActions } from '../actions/alertActions.js';

import './styles/style.scss';

class LoginForgotSetPswPage extends React.Component {
form: FormWithConstraints;
password: HTMLInputElement;

  constructor(props) {
    super(props);

    this.state = {
      useremail: '',
      password: '',
      cpassword: ''
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleReset = this.handleReset.bind(this);
  }

  handleChange(event) {
    const { name, value } = event.target;
    const target = event.currentTarget;
    this.form.validateFields(target);
    this.setState( (state) => ({[name]: value}) );
  }

  handleSubmit(event) {
    event.preventDefault();
    const {useremail, password, cpassword} = this.state;
    const { dispatch, user } = this.props;
    this.form.validateFields();
    if (!this.form.isValid()) {
      alert('Invalid values!');
    } else{
    if (user && password && cpassword) {
        console.log("Loginform: handlesubmit(), ");
        dispatch(userActions.loginForgotSetPsw(user, password, cpassword));
      }
    }
  }

  handleReset(event) {
    event.preventDefault();
    //var form_ = ReactDOM.findDOMNode(this.form);
    //form_.reset();
    this.setState((state) => ({ useremail: '', password: '', cpassword: '' }));
    const { dispatch } = this.props;
    dispatch(alertActions.clear());
    dispatch(userActions.clear());
  }



  render() {
    const {
      loginForgotSetPswIn, loginForgotSetPswSuccess, loginForgotSetPswFailed, user, loggingIn, loggedIn, loginFailed
    } = this.props;

    const { useremail, password, cpassword } = this.state;

    return (
      loggedIn ? <DashBoardP/> :

    <div >
      <div><NavBarL/></div>
      <FormWithConstraints name="resetForm"  className="reg-form" ref={formWithConstraints => this.form = formWithConstraints} onSubmit={this.handleSubmit}>
      <div className="auth-form">

        <div className="flex-top flex-row common-flex-center registration-heading">
          <div className="">Enter New Password!</div>
        </div>



        <Media query="(max-width: 799px)">
                  {matches =>
                    matches ? (

                    <div className="flex-top">

                    <div className="flex-row common-flex-center mobile-inputs">
                      <div className="flex-item "><input type="password" placeholder="5ecUrE pAsSWorD" name="password" value={password} onChange={this.handleChange} required pattern=".{8,}"/>

                      <FieldFeedbacks for="password" show="all">
                      <FieldFeedback when="valueMissing" />
                      <FieldFeedback when="patternMismatch">
                        Should be at least 8 characters long
                      </FieldFeedback>
                      <FieldFeedback when={value => !/\d/.test(value)} warning>
                        Should contain numbers
                      </FieldFeedback>
                      <FieldFeedback when={value => !/[a-z]/.test(value)} warning>
                        Should contain small letters
                      </FieldFeedback>
                      <FieldFeedback when={value => !/[A-Z]/.test(value)} warning>
                        Should contain capital letters
                      </FieldFeedback>
                      <FieldFeedback when={value => !/\W/.test(value)} warning>
                        Should contain special characters
                      </FieldFeedback>
                    </FieldFeedbacks>
                    </div>

                      <div className="flex-item "><input type="password" placeholder="confirm password" name="cpassword" value={cpassword} onChange={this.handleChange} required pattern=".{8,}"/>

                      <FieldFeedbacks for="cpassword" show="all">
                      <FieldFeedback when={value => value !== user.password}>Not the same password</FieldFeedback>
                    </FieldFeedbacks>

                      </div>
                    </div>

                    </div>
                    ) : (

                    <div className="flex-top flex-row common-flex-center">

                    <div className="flex-top">
                    <div className="flex-column flex-left">
                      <div className="flex-item "><label>password</label></div>
                      <div className="flex-item "><label>password</label></div>
                    </div>


                    <div className="flex-column flex-right">
                      <div className="flex-item "><input type="password" placeholder="5ecUrE pAsSWorD" name="password" value={password} onChange={this.handleChange} required pattern=".{8,}"/>

                      <FieldFeedbacks for="password" show="all">
                      <FieldFeedback when="valueMissing" />
                      <FieldFeedback when="patternMismatch">
                        Should be at least 8 characters long
                      </FieldFeedback>
                      <FieldFeedback when={value => !/\d/.test(value)} warning>
                        Should contain numbers
                      </FieldFeedback>
                      <FieldFeedback when={value => !/[a-z]/.test(value)} warning>
                        Should contain small letters
                      </FieldFeedback>
                      <FieldFeedback when={value => !/[A-Z]/.test(value)} warning>
                        Should contain capital letters
                      </FieldFeedback>
                      <FieldFeedback when={value => !/\W/.test(value)} warning>
                        Should contain special characters
                      </FieldFeedback>
                    </FieldFeedbacks>
                    </div>

                      <div className="flex-item "><input type="password" placeholder="confirm password" name="cpassword" value={cpassword} onChange={this.handleChange} required pattern=".{8,}"/>

                      <FieldFeedbacks for="cpassword" show="all">
                      <FieldFeedback when={value => value !== password}>Not the same password</FieldFeedback>
                    </FieldFeedbacks>

                      </div>
                    </div>

                    </div>
                    </div>
                    )
                  }
                </Media>









        <Media query="(max-width: 799px)">
                  {matches =>
                    matches ? (
                    <div>
                    <div className="flex-top flex-row common-flex-center mobile-buttons">
                      <div className="button-reg"><button type="submit">submit</button></div>
                    </div>
                    <div className="flex-top flex-row common-flex-center mobile-buttons">
                      <div className="button-reg"><Link to="/login" style={{ textDecoration: 'none' }}><button>login</button></Link></div>
                    </div>
                    <div className="flex-top flex-row common-flex-center mobile-buttons">
                      <div className="button-reg"><button onClick={this.handleReset}>reset</button></div>
                    </div>
                    </div>
                    ) : (

                    <div className="flex-top flex-row common-flex-center">
                      <div className="button-reg"><button type="submit">submit</button></div>
                      <div className="button-reg"><Link to="/login" style={{ textDecoration: 'none' }}><button>login</button></Link></div>
                      <div className="button-reg"><button onClick={this.handleReset}>reset</button></div>
                    </div>

                    )
                  }
                </Media>


                { loginForgotSetPswSuccess &&
                <div className="flex-top flex-row common-flex-center">
                <div className="flex-top flex-row common-flex-center common-alert-error">
                  <div className="">Success! You can now login with your new password.</div>
                </div></div> }


        { loginForgotSetPswFailed &&
        <div className="flex-top flex-row common-flex-center">
        <div className="flex-top flex-row common-flex-center common-alert-error">
          <div className=""></div>
        </div></div> }

      </div>
      </FormWithConstraints>
        <div><StartPageFooter/></div>
      </div>
    );
  }
}

function mapStateToProps(state) {
  const {
    loginForgotSetPswIn, loginForgotSetPswSuccess, loginForgotSetPswFailed, user
  } = state.authentication;
  //const { message } = state.alert;
  const {
    loggingIn, loggedIn, loginFailed
  } = state.authentication;

  return {
    loginForgotSetPswIn, loginForgotSetPswSuccess, loginForgotSetPswFailed, user, loggingIn, loggedIn, loginFailed
  };
}

const connectedLoginForm = withRouter(connect(mapStateToProps)(LoginForgotSetPswPage));
export {
  connectedLoginForm as LoginForgotSetPswPage
};
