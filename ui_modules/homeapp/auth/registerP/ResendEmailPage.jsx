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
import Media from "react-media";
//import jQuery from 'jquery';
import {userActions} from '../actions/UserActions.js';
//import { alertActions } from '../actions/alertActions.js';
import { DashBoardP } from '../../dashboard/dashboardP/DashBoardP.jsx';
import { withRouter } from 'react-router-dom';
import { Progress } from '../../../common_components/progress/progress/Progress/Progress.jsx';
import { FlashPopups } from '../../../common_components/popups/popups/FlashPopup/FlashPopups.jsx';

import {
  NavBarL
} from '../homeP/NavBarL.jsx';
import {
  StartPageFooter
} from '../homeP/StartPageFooter.jsx';

import { FormWithConstraints, FieldFeedbacks, FieldFeedback } from 'react-form-with-constraints';
import { DisplayFields } from 'react-form-with-constraints-tools';

import './styles/style.scss';

class ResendEmailPage extends React.Component {
  form: FormWithConstraints;
  password: HTMLInputElement;

  constructor(props) {
    super(props);

    this.state = {
        user: {
            useremail: '',
            password: '',
            //cpassword: ''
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
      if (user.useremail && user.password) {
          dispatch(userActions.registerResend(user));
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
        //cpassword: ''
    },
    submitted: false
    }) );
    const { dispatch } = this.props;
    //dispatch(alertActions.clear());
    dispatch(userActions.clear());
  }


  render() {
    const { registerResending, regConfirmtnPending, regResendFailed } = this.props;
    const { user, submitted } = this.state;
    const {
      loggingIn, loggedIn, loginFailed
    } = this.props;

    return (
    loggedIn ? <DashBoardP/> :
    <div >
      <div><NavBarL/></div>

        <FormWithConstraints name="registerForm" className="reg-form" ref={formWithConstraints => this.form = formWithConstraints} onSubmit={this.handleSubmit}>
        <div className="auth-form">

          <div className="flex-top flex-row common-flex-center registration-heading">
            <div className="">Resend verification email!</div>
          </div>




          <Media query="(max-width: 799px)">
                    {matches =>
                      matches ? (

                      <div >

                      <div className="flex-top flex-row common-flex-center mobile-inputs">
                        <div className="flex-item "><input type="email" placeholder="abc@xy.z" name="useremail" value={user.useremail} onChange={this.handleChange} required /></div>
                      </div>
                      <div className="flex-top flex-row common-flex-center mobile-inputs">
                        <div className="flex-item "><input type="password" placeholder="5ecUrE pAsSWorD" name="password" value={user.password} onChange={this.handleChange} required/></div>
                      </div>

                      <div className="flex-top flex-row common-flex-center mobile-buttons">
                      <div className="button-reg"><button type="submit">resend</button>  </div></div>

                      <div className="flex-top flex-row common-flex-center mobile-buttons">
                      <div className="button-reg"><Link to="/signup" style={{ textDecoration: 'none' }}><button>sign up</button></Link></div>
                      </div>
                      <div className="flex-top flex-row common-flex-center mobile-buttons">
                      <div className="button-reg"><button onClick={this.handleReset}>reset</button></div>
                      </div>

                      </div>
                      ) : (
                      <div>
                      <div className="flex-top flex-row common-flex-center">

                      <div className="flex-top">
                        <div className="flex-column flex-left">
                          <div className="flex-item "><label>email</label></div>
                          <div className="flex-item "><label>password</label></div>
                        </div>

                        <div className="flex-column flex-right">
                          <div className="flex-item "><input type="email" placeholder="abc@xy.z" name="useremail" value={user.useremail} onChange={this.handleChange} required /></div>
                          <div className="flex-item "><input type="password" placeholder="5ecUrE pAsSWorD" name="password" value={user.password} onChange={this.handleChange} required/></div>
                        </div>

                      </div></div>

                      <div className="flex-top flex-row common-flex-center">
                        <button type="submit">resend</button>
                        <Link to="/signup" style={{ textDecoration: 'none' }}><button>sign up</button></Link>
                        <button onClick={this.handleReset}>reset</button>
                      </div>


                      </div>
                      )
                    }
                  </Media>


        </div>
        </FormWithConstraints>
        <div><StartPageFooter/></div>
        <div><Progress/></div>
        <div><FlashPopups/></div>

        </div>
    );
  }
}
/*{ regConfirmtnPending &&
<div className="flex-top flex-row common-flex-center">
<div className="flex-top flex-row common-flex-left common-alert-message">
  <div className="">An email has been sent to your email address.<br/>Please click the confirmation link to complete registration.<br/>Be sure to check the spam folder.</div>
</div> </div>}

{ regResendFailed &&
<div className="flex-top flex-row common-flex-center">
<div className="flex-top flex-row common-flex-left common-alert-error">
  <div className=""></div>
</div> </div>}*/
function mapStateToProps(state) {
    const { registerResending, regConfirmtnPending, regResendFailed } = state.registration;
    //const { message } = state.alert;
    const {
      loggingIn, loggedIn, loginFailed
    } = state.authentication;

    return {
        registerResending,
        regConfirmtnPending,
        regResendFailed,
        loggingIn, loggedIn, loginFailed

    };
}

const connectedRegisterForm = withRouter(connect(mapStateToProps)(ResendEmailPage));
export { connectedRegisterForm as ResendEmailPage };
