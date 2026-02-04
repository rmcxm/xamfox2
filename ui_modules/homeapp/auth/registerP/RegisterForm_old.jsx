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
import {userActions} from '../actions/UserActions.js';

import './styles/style.scss';

class RegisterForm extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
        user: {
            useremail: '',
            password: '',
            cpassword: ''
        },
        submitted: false,
        psw_len_invalid: false,
        //psw_matches: false
    };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleChangeStateBased = this.handleChangeStateBased.bind(this);

  }

  handleChangeStateBased(event){
    event.preventDefault();
    //this.setState({ submitted: true });
    const { name, value } = event.target;
    const { user } = this.state;
    const { dispatch } = this.props;
    this.setState( (state) => ({
        user: {
            ...user,
            [name]: value
        }
    }) );

    userActions.registerValidate(user);
    console.log("this.state.user.password:",this.state.user.password,"this.state.user.cpassword:",this.state.user.cpassword);
    console.log("compare:",this.state.user.password ==this.state.user.cpassword);

  }


  handleChange(event) {
    //reset handlesubmit error bool
    const { name, value } = event.target;
    const { user } = this.state;
    //set psw == cpsw and length of psw bool

    if ((name == 'password' || name == 'cpassword') && (value.length < 10) && (value.length > 0))
    {
      //this.setState({ psw_len_valid: false });
      //var pswNode = ReactDOM.findDOMNode(this.refs.psw);
      //pswNode.innerHTML = "inner html set";
      this.setState( (state) => ({
          user: {
              ...user,
              [name]: value
          }

      }) );
      //this.state.psw_len_invalid = true;

      //React.renderComponent(this).setProps({psw_len_valid: false});
      //this.props.psw_len_valid = false;
      //this.props.psw_matches = false;
    }
    else{
      //this.setState({ psw_len_valid: true });

      if (this.state.user.password == this.state.user.cpassword)
      {
        //this.setState( (state) => ({ psw_matches: true }) );
        this.setState( (state) => ({
            user: {
                ...user,
                [name]: value
            }
            //psw_len_valid: true,
            //psw_matches: true
        }) );
        //this.props.psw_len_valid = true;
        //this.props.psw_matches = true;
      }
      else{
        //this.setState( (state) => ({ psw_matches: false }) );
        this.setState( (state) => ({
            user: {
                ...user,
                [name]: value
            }
            //psw_len_valid: true,
            //psw_matches: false
        }) );
        //this.props.psw_len_valid = true;
        //this.props.psw_matches = false;
      }
    }
    //const {psw_matches} = this.props;
    //const { psw_matches } = this.state;
    //const { dispatch } = this.props;
    //this.forceUpdate();
    //this.handleSubmit(event);

    console.log("this.state.user.password:",this.state.user.password,"this.state.user.cpassword:",this.state.user.cpassword);
    console.log("compare:",this.state.user.password ==this.state.user.cpassword);

  }

  handleSubmit(event) {
      event.preventDefault();

      //verify if validations passed or set a error bool

      this.setState({ submitted: true });
      const { user } = this.state;
      const { dispatch } = this.props;
      if (user.useremail && user.password && user.cpassword) {
          dispatch(userActions.register(user));
      }
  }



  render() {
    const { registeringNewUser, regConfirmtnPending, registrationFailed, message, psw_len_invalid, cpsw_len_invalid, psw_matches, psw_is_insecure  } = this.props;
    const { user, submitted } = this.state;
    //this.forceUpdate();

    //var psw_matches2 = this.state.psw_matches;

    return (
      <div >
        <form name="registerForm" onSubmit={this.handleSubmit}>
        <div className="auth-form">

          <div className="flex-top flex-row common-flex-center registration-heading">
            <div className="">New User?, <br/> Sign Up!</div>
          </div>

          <div className="flex-top">
            <div className="flex-column flex-left">
              <div className="flex-item "><label>email</label></div>
              <div className="flex-item "><label>password</label></div>
              <div className="flex-item "><label>password</label></div>
            </div>

            <div className="flex-column flex-right">
              <div className="flex-item "><input type="email" placeholder="enter email here" name="useremail" value={user.useremail} onChange={this.handleChange}/></div>
              <div className="flex-item "><input type="password" placeholder="enter password here" name="password" value={user.password} onChange={this.handleChange} required pattern=".{8,}"/>

              <FieldFeedbacks for="password" show="all">
              <FieldFeedback when="valueMissing" />
              <FieldFeedback when="patternMismatch">
                Should be at least 5 characters long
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
              <div className="flex-item "><input type="password" placeholder="confirm password" name="cpassword" value={user.cpassword} onChange={this.handleChange} required pattern=".{8,}/></div>
            </div>

          </div>

          <div className="flex-top flex-row flex-center">
            <div className=""><button type="submit">sign up</button></div>
            <div className=""><Link to="/login" style={{ textDecoration: 'none' }}><button>login</button></Link></div>
            <div className=""><button type="submit">reset</button></div>
          </div>

          { psw_len_invalid &&
          <div className="flex-top flex-row common-flex-left common-alert-error">
            Password has to be atleast 11 digit long.
          </div> }

          { cpsw_len_invalid &&
          <div className="flex-top flex-row common-flex-left common-alert-error">
            'Confirm Password' has to be atleast 11 digit long.
          </div> }

          { !psw_matches &&
          <div className="flex-top flex-row common-flex-left common-alert-error">
            Passwords do not match!
          </div> }

          { regConfirmtnPending &&
          <div className="flex-top flex-row common-flex-left common-alert-message">
            <div className="">An email has been sent to your email address.<br/>Please click the confirmation link to complete registration.<br/>Be sure to check the spam folder.</div>
          </div> }

          { registrationFailed &&
          <div className="flex-top flex-row common-flex-left common-alert-error">
            <div className="">{message}</div>
          </div> }

        </div>
        </form>
      </div>
    );
  }
}

//export {
//  RegisterForm
//};
function mapStateToProps(state) {
    const { registeringNewUser, regConfirmtnPending, registrationFailed, psw_len_invalid, cpsw_len_invalid, psw_matches, psw_is_insecure } = state.registration;
    const { message } = state.alert;

    return {
        registeringNewUser,
        regConfirmtnPending,
        registrationFailed,
        message, psw_len_invalid, cpsw_len_invalid, psw_matches, psw_is_insecure

    };
}

const connectedRegisterForm = connect(mapStateToProps)(RegisterForm);
export { connectedRegisterForm as RegisterForm };
