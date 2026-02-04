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
import { HashRouter } from 'react-router-dom';
import Media from "react-media";
//import jQuery from 'jquery';
import {
  userActions
} from '../actions/UserActions.js';
import { alertActions } from '../actions/alertActions.js';
//import { history } from '../../common/history/history.js';
import { withRouter } from 'react-router-dom';
import { withCookies, Cookies } from 'react-cookie';
import { instanceOf } from 'prop-types';

import './styles/style.scss';

class LoginForm extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      useremail: '',
      password: ''
    };
    const { cookies } = this.props;

    cookies : instanceOf(Cookies).isRequired

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleReset = this.handleReset.bind(this);
  }

  handleChange(event) {
    const { name, value } = event.target;
    const target = event.currentTarget;
    this.setState( (state) => ({[name]: value}) );
  }

  handleSubmit(e) {
    e.preventDefault();
    const {useremail, password} = this.state;
    const { dispatch } = this.props;
    const { cookies } = this.props;cookies : instanceOf(Cookies).isRequired
    if (useremail && password) {
        console.log("Loginform: handlesubmit(), ");
        dispatch(userActions.login(useremail, password, this.props.history, cookies));
      }

    //this.props.history.push('/');---->>> workss....

    //const { loggedIn } = this.props;
    //console.log("login-ed-in:",loggedIn);
    //history.push("/");
    //console.log("context:",this.context);
    /*if (this.props.loggedIn){
      console.log("login-ed-in2:",loggedIn);
      this.props.history.push("/");
    }*/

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
      loggingIn, loggedIn, loginFailed
    } = this.props;

    const { useremail, password, submitted } = this.state;

    return (
      <div >
        <form name="loginForm" className="reg-form" onSubmit={this.handleSubmit}>
        <div className="auth-form">

          <div className="flex-top flex-row common-flex-center registration-heading">
            <div className="">Login!</div>
          </div>




                    <Media query="(max-width: 799px)">
                              {matches =>
                                matches ? (

                                <div className="flex-top">

                                <div className="flex-row common-flex-center mobile-inputs">

                                    <div className="flex-item "><input type="email" placeholder="abc@xy.z" name="useremail" value={useremail} onChange={this.handleChange} required/></div>
                                    <div className="flex-item "><input type="password" placeholder="5ecUrE pAsSWorD" name="password" value={password} onChange={this.handleChange} required/></div>


                                <div className="flex-top flex-row common-flex-center">
                                  <div className="flex-item ">
                                    <div><Link to="/forgot" style={{ textDecoration: 'none', fontSize: '0.75em' }}>forgot password</Link></div>
                                  </div>
                                </div>


                                <div className="flex-top flex-row common-flex-center mobile-buttons">
                                <div className="button-reg"><button type="submit">login</button>
                                { loggingIn }
                                </div>  </div>
                                <div className="flex-top flex-row common-flex-center mobile-buttons">
                                  <div className="button-reg"><Link to="/signup" style={{ textDecoration: 'none' }}><button>new user</button></Link></div>
                                </div>
                                <div className="flex-top flex-row common-flex-center mobile-buttons">
                                  <div className="button-reg"><button onClick={this.handleReset}>reset</button></div>
                                </div>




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
                                    <div className="flex-item "><input type="email" placeholder="abc@xy.z" name="useremail" value={useremail} onChange={this.handleChange} required/></div>
                                    <div className="flex-item "><input type="password" placeholder="5ecUrE pAsSWorD" name="password" value={password} onChange={this.handleChange} required/></div>
                                  </div>
                                </div>

                                </div>

                                <div className="flex-top flex-row common-flex-center">
                                  <div className="flex-item ">
                                    <div><Link to="/forgot" style={{ textDecoration: 'none', fontSize: '0.75em' }}>forgot password</Link></div>
                                  </div>
                                </div>

                                <div className="flex-top flex-row common-flex-center">
                                  <div><button type="submit">login</button>
                                  { loggingIn }

                                  </div>

                                  <div><Link to="/signup" style={{ textDecoration: 'none' }}><button>new user</button></Link></div>
                                  <div><button onClick={this.handleReset}>reset</button></div>
                                </div>

                                </div>
                                )
                              }
                            </Media>





          { loggedIn &&
          <div className="flex-top flex-row common-flex-center">
          <div className="flex-top flex-row common-flex-center common-alert-message">
            <div className=""></div>
          </div></div> }

          { loginFailed &&
          <div className="flex-top flex-row common-flex-center">
          <div className="flex-top flex-row common-flex-center common-alert-error">
            <div className=""></div>
          </div></div> }

        </div>
        </form>
      </div>
    );
  }
}

function mapStateToProps(state) {
  const {
    loggingIn, loggedIn, loginFailed
  } = state.authentication;
  //const { message } = state.alert;

  return {
    loggingIn, loggedIn, loginFailed
  };
}

const connectedLoginForm = withRouter(connect(mapStateToProps)(LoginForm));
export {
  connectedLoginForm as LoginForm
};
