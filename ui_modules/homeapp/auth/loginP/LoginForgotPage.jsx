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

class LoginForgotPage extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      useremail: '',
      password: ''
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleReset = this.handleReset.bind(this);
  }

  handleChange(event) {
    const { name, value } = event.target;
    const target = event.currentTarget;
    this.setState( (state) => ({[name]: value}) );
  }

  handleSubmit(event) {
  event.preventDefault();
  const {useremail, password} = this.state;
  const { dispatch } = this.props;
  if (useremail) {
      console.log("Loginform: handlesubmit(), ");
      dispatch(userActions.loginForgot(useremail, password, this.props.history));
    }
  }

  handleReset(event) {
    event.preventDefault();
    //var form_ = ReactDOM.findDOMNode(this.form);
    //form_.reset();
    this.setState((state) => ({ useremail: '', password: '' }));
    const { dispatch } = this.props;
    dispatch(alertActions.clear());
    dispatch(userActions.clear());
  }

  render() {
    const {
      loginForgotIn, loginForgotSuccess, loginForgotFailed, loggingIn, loggedIn, loginFailed
    } = this.props;

    const { useremail, password, submitted } = this.state;

    return (
    loggedIn ? <DashBoardP/> :

      <div >
      <div><NavBarL/></div>
        <form name="loginForm" className="reg-form" onSubmit={this.handleSubmit}>
        <div className="auth-form">

          <div className="flex-top flex-row common-flex-center registration-heading">
            <div className="">Reset Password!</div>
          </div>




          <Media query="(max-width: 799px)">
                    {matches =>
                      matches ? (

                      <div >

                      <div className="flex-top flex-row common-flex-center mobile-inputs">
                          <div className="flex-item "><input type="email" placeholder="abc@xy.z" name="useremail" value={useremail} onChange={this.handleChange} required/></div>
                      </div>

                      <div className="flex-top flex-row common-flex-center mobile-buttons">
                      <div className="button-reg"><button type="submit">reset</button>
                      { loginForgotIn }
                      </div></div>

                      <div className="flex-top flex-row common-flex-center mobile-buttons">
                      <div className="button-reg"><Link to="/login" style={{ textDecoration: 'none' }}><button>login</button></Link></div>
                      </div>
                      <div className="flex-top flex-row common-flex-center mobile-buttons">
                      <div className="button-reg"><button onClick={this.handleReset}>clear</button></div>
                      </div>

                      </div>
                      ) : (
                      <div>
                      <div className="flex-top flex-row common-flex-center">

                      <div className="flex-top">
                        <div className="flex-column flex-left">
                          <div className="flex-item "><label>email</label></div>
                        </div>
                        <div className="flex-column flex-right">
                          <div className="flex-item "><input type="email" placeholder="abc@xy.z" name="useremail" value={useremail} onChange={this.handleChange} required/></div>
                        </div>
                      </div></div>

                      <div className="flex-top flex-row common-flex-center">
                        <div><button type="submit">reset</button>
                        { loginForgotIn }
                        </div>

                        <div className=""><Link to="/login" style={{ textDecoration: 'none' }}><button>login</button></Link></div>
                        <div><button onClick={this.handleReset}>clear</button></div>
                      </div>


                      </div>
                      )
                    }
                  </Media>


          { loginForgotFailed &&
          <div className="flex-top flex-row common-flex-center">
          <div className="flex-top flex-row common-flex-left common-alert-error">
            <div className=""></div>
          </div> </div>}

        </div>
        </form>
        <div><StartPageFooter/></div>
      </div>
    );
  }
}

function mapStateToProps(state) {
  const {
    loginForgotIn, loginForgotSuccess, loginForgotFailed, user
  } = state.authentication;
  //const { message } = state.alert;
  const {
    loggingIn, loggedIn, loginFailed
  } = state.authentication;

  return {
    loginForgotIn, loginForgotSuccess, loginForgotFailed, user, loggingIn, loggedIn, loginFailed
  };
}

const connectedLoginForm = withRouter(connect(mapStateToProps)(LoginForgotPage));
export {
  connectedLoginForm as LoginForgotPage
};
