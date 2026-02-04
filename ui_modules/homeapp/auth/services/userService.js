//import { authHeader } from '../helpers/auth-header.js';
import Cookies from 'universal-cookie';
const cookies = new Cookies();
export const userService = {
    login,
    logout,
    loginForgot,
    loginForgotSetPsw,
    sessAuth,
    register,
    registerResend,

    getAll,
    getById,
    update,
    delete: _delete
};

function login(useremail, password) {
  const requestOptions = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ useremail, password })
  };

  return fetch('/auth/authenticate', requestOptions).then(handleLoginResponse);
  /*return fetch('/auth/authenticate', requestOptions)
      .then(response => {
          if (!response.ok) {
              return Promise.reject(response);
          }

          return response.json();
      })
      .then(user => {
          // login successful if there's a jwt token in the response
          if (user && user.token) {
              // store user details and jwt token in local storage to keep user logged in between page refreshes
              localStorage.setItem('user', JSON.stringify(user));
          }

          return user;
      });*/
}
function handleLoginResponse(response) {
  console.log('response..........................');
  console.log(response);
  console.log(response.headers.get('set-cookie'));
  console.log(document.cookie);
  console.log(response.headers['set-cookie']);

  if(response.status == 200){
    //return Promise.resolve(response.statusText);

    return Promise.resolve(response);

  }
  console.log('response..........................');
    if (!response.ok) {
      console.log('response..........................');

        //return Promise.reject(response.statusText);
        return Promise.reject(response);
    }
    return response.json();
}

function logout(useremail) {
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ useremail })
    };
    return fetch('/auth/logout', requestOptions).then(handleLoginResponse);
}

function getAll() {
    const requestOptions = {
        method: 'GET',
        headers: authHeader()
    };

    return fetch('/users', requestOptions).then(handleResponse);
}

function getById(id) {
    const requestOptions = {
        method: 'GET',
        headers: authHeader()
    };

    return fetch('/users/' + _id, requestOptions).then(handleResponse);
}

function register(user) {
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
    };

    return fetch('/auth/register', requestOptions).then(handleResponse);
}
function registerResend(user) {
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
    };

    return fetch('/auth/registerResend', requestOptions).then(handleResponse);
}
function loginForgot(useremail) {
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ useremail })
    };

    return fetch('/auth/loginForgot', requestOptions).then(handleResponse);
}
function loginForgotSetPsw(useremail,password, cpassword) {
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ useremail,password, cpassword })
    };

    return fetch('/auth/loginForgotSetPsw', requestOptions).then(handleResponse);
}
function sessAuth() {
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({  })
    };
    return fetch('/auth/sessVerify', requestOptions).then(handleResponse);
}
function update(user) {
    const requestOptions = {
        method: 'PUT',
        headers: { ...authHeader(), 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
    };

    return fetch('/users/' + user.id, requestOptions).then(handleResponse);;
}

// prefixed function name with underscore because delete is a reserved word in javascript
function _delete(id) {
    const requestOptions = {
        method: 'DELETE',
        headers: authHeader()
    };

    return fetch('/users/' + id, requestOptions).then(handleResponse);;
}

function handleResponse(response) {
  console.log('response..........................');
  console.log(response);
  if(response.status == 200){
    //return Promise.resolve(response.statusText);
    return Promise.resolve(response);

  }
  console.log('response..........................');
    if (!response.ok) {
      console.log('response..........................');

        //return Promise.reject(response.statusText);
        return Promise.reject(response);
    }
    return response.json();
}
