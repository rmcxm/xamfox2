import React from 'react';
import {
  BrowserRouter,
  Route,
  Link
} from "react-browser-router";
import { StartPageFooter } from './StartPageFooter.jsx';

import './styles/StartPageBody.scss';
import { withRouter } from 'react-router-dom';
import Media from "react-media";

class StartPageBody0 extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <div>

      <div className="flex-grid-thirds">

      <Media query="(max-width: 799px)">
                {matches =>
                  matches ? (
                  <div></div>
                  ) : (

                  <div className="col-left-quote">

                  <p><q><i>
                  I have no education. I have inspiration. If I was educated, I would be a damn fool.
                  </i></q> -Bob Marley</p>

                  </div>

                  )
                }
              </Media>



        <div className="col-central">
        <div className="brand-name">

        <div className="brand-head">
        FOXBOOK
        </div>


        <div className="brand-subhead">
        a social media platform for millennial students
        </div>
        </div>
        </div>

        <Media query="(max-width: 799px)">
                  {matches =>
                    matches ? (
                    <div></div>
                    ) : (

                    <div className="col-right">
                    Go ahead:<Link to="/login" style={{ textDecoration: 'none', marginLeft: '3px', marginRight: '3px', fontSize: '1.3em' }}> login </Link> or <Link to="/signup" style={{ textDecoration: 'none', marginLeft: '3px', marginRight: '3px', fontSize: '1.3em' }}> sign up </Link>
                    </div>

                    )
                  }
                </Media>


      </div>
      <StartPageFooter/>
    </div>
    )
  }
};

const cStartPageBody0 = withRouter(StartPageBody0);
export {
  cStartPageBody0 as StartPageBody0
};
