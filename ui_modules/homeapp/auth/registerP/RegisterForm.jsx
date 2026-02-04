import React from 'react';
import {connect} from 'react-redux';
import {BrowserRouter, Route, Link} from "react-browser-router";
import ReactDOM from 'react-dom';
import Media from "react-media";

//import jQuery from 'jquery';
import {userActions} from '../actions/UserActions.js';
import { alertActions } from '../actions/alertActions.js';

import { FormWithConstraints, FieldFeedbacks, FieldFeedback } from 'react-form-with-constraints';
import { DisplayFields } from 'react-form-with-constraints-tools';

import './styles/style.scss';

class RegisterForm extends React.Component {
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
    dispatch(alertActions.clear());
    dispatch(userActions.clear());
  }


  render() {
    const { registeringNewUser, regConfirmtnPending, registrationFailed } = this.props;
    const { user, submitted } = this.state;

    return (
      <div >
        <FormWithConstraints name="registerForm"  className="reg-form" ref={formWithConstraints => this.form = formWithConstraints} onSubmit={this.handleSubmit}>
        <div className="auth-form">

          <div className="flex-top flex-row common-flex-center registration-heading">
            <div className="">New User?, <br/> Sign Up!</div>
          </div>



          <Media query="(max-width: 799px)">
                    {matches =>
                      matches ? (

                      <div className="flex-top">

                      <div className="flex-row common-flex-center mobile-inputs">
                        <div className="flex-item "><input type="email" placeholder="abc@xy.z" name="useremail" value={user.useremail} onChange={this.handleChange} required /></div>
                        <div className="flex-item "><input type="password" placeholder="5ecUrE pAsSWorD" name="password" value={user.password} onChange={this.handleChange} required pattern=".{8,}"/>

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

                        <div className="flex-item "><input type="password" placeholder="confirm password" name="cpassword" value={user.cpassword} onChange={this.handleChange} required pattern=".{8,}"/>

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
                        <div className="flex-item "><label>email</label></div>
                        <div className="flex-item "><label>password</label></div>
                        <div className="flex-item "><label>password</label></div>
                      </div>


                      <div className="flex-column flex-right">
                        <div className="flex-item "><input type="email" placeholder="abc@xy.z" name="useremail" value={user.useremail} onChange={this.handleChange} required /></div>
                        <div className="flex-item "><input type="password" placeholder="5ecUrE pAsSWorD" name="password" value={user.password} onChange={this.handleChange} required pattern=".{8,}"/>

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

                        <div className="flex-item "><input type="password" placeholder="confirm password" name="cpassword" value={user.cpassword} onChange={this.handleChange} required pattern=".{8,}"/>

                        <FieldFeedbacks for="cpassword" show="all">
                        <FieldFeedback when={value => value !== user.password}>Not the same password</FieldFeedback>
                      </FieldFeedbacks>

                        </div>
                      </div>

                      </div>
                      </div>
                      )
                    }
                  </Media>


          <div className="flex-top flex-row common-flex-center">
            <div className="flex-item ">
              <Link to="/resend" style={{ textDecoration: 'none', fontSize: '0.75em' }}>resend verification email</Link>
            </div>
          </div>

          <Media query="(max-width: 799px)">
                    {matches =>
                      matches ? (
                      <div>
                      <div className="flex-top flex-row common-flex-center mobile-buttons">
                        <div className="button-reg"><button type="submit">sign up</button></div>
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
                        <div className="button-reg"><button type="submit">sign up</button></div>
                        <div className="button-reg"><Link to="/login" style={{ textDecoration: 'none' }}><button>login</button></Link></div>
                        <div className="button-reg"><button onClick={this.handleReset}>reset</button></div>
                      </div>

                      )
                    }
                  </Media>

        </div>
        </FormWithConstraints>
      </div>
    );
  }
}
/*          { regConfirmtnPending &&
          <div className="flex-top flex-row common-flex-center">
          <div className="flex-top flex-row common-flex-center common-alert-message">
            <div className="">An email has been sent to your email address.<br/>Please click the confirmation link to complete registration.<br/>Be sure to check the spam folder.</div>
          </div></div> }

          { registrationFailed &&
          <div className="flex-top flex-row common-flex-center">
          <div className="flex-top flex-row common-flex-center common-alert-error">
            <div className=""></div>
          </div></div> }
*/
function mapStateToProps(state) {
    const { registeringNewUser, regConfirmtnPending, registrationFailed } = state.registration;
    //const { message } = state.alert;

    return {
        registeringNewUser,
        regConfirmtnPending,
        registrationFailed
    };
}

const connectedRegisterForm = connect(mapStateToProps)(RegisterForm);
export { connectedRegisterForm as RegisterForm };
