import React from 'react';
import {
  connect
} from 'react-redux';
import {
  BrowserRouter,
  Route,
  Link
} from "react-browser-router";
import {
  NavBarL
} from '../homeP/NavBarL.jsx';

import {
  StartPageFooter
} from '../homeP/StartPageFooter.jsx';

import './styles/style.scss';

class Faqs extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <div >
      <div><NavBarL/></div>


      <div className="flex-top flex-row common-flex-center registration-heading brand-faqs-heading">
        <div className="">Frequently Asked Questions</div>
      </div>

      <div className="brand-faqs-body">
        <div className="brand-faqs-card">Why should I use examfox?
          <div className="brand-faqs-card-content">
            You should use if you wanna really succeed in life man.
          </div>
        </div>

        <div className="brand-faqs-card">Who are the audience of examfox?
          <div className="brand-faqs-card-content">
            Basically it is used by all students.
          </div>
        </div>

        <div className="brand-faqs-card">When should I use examfox?
          <div className="brand-faqs-card-content">
            Day or night or whenever you want man.
          </div>
        </div>

        <div className="brand-faqs-card">Why should I trust examfox?
          <div className="brand-faqs-card-content">
            Being based on DL AI or blockchain tech, security and anonymity are prime features of examfox.
          </div>
        </div>

        <div className="brand-faqs-card">What is your surname?
          <div className="brand-faqs-card-content">
            I am the one who knocks. Now you guess boss.
          </div>
        </div>
      </div>

      <div><StartPageFooter/></div>
      </div>

    );
  }
}

export {
  Faqs
};
