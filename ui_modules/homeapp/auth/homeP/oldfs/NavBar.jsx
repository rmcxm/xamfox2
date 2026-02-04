import React from 'react';
import { connect } from 'react-redux';
import {
    BrowserRouter,
    Route,
    Link
} from "react-browser-router";
import './CSSOverride.css';

class NavBar extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <div>

    <nav class="navbar navbar-default navbar-inverse">
      <div class="container-fluid">

        <div class="navbar-header">
          <button type="button" class="navbar-toggle collapsed" data-toggle="collapse" data-target="#bs-example-navbar-collapse-1" aria-expanded="false">
            <span class="sr-only">Toggle navigation</span>
            <span class="icon-bar"></span>
            <span class="icon-bar"></span>
            <span class="icon-bar"></span>
          </button>


            <div class="container-fluid">
              <div class="navbar-brand navbar-header">
                <Link to="/"><img alt="Xamfox" src="logos/logo7sm.jpg" ></img></Link>
              </div>
            </div>


        </div>

        <div class="collapse navbar-collapse" id="bs-example-navbar-collapse-1">



          <ul class="nav navbar-nav ">
          <li><Link to="/about">About</Link></li>
          <li><Link to="/blog">Blog</Link></li>
          </ul>


          <ul class="nav navbar-nav navbar-right">
          <li><Link to="/signup">Sign Up</Link></li>
          <li><Link to="/signin">Sign In</Link></li>
          </ul>

        </div>
      </div>
    </nav>


    </div>
    )
  }
};

export {
  NavBar
};
