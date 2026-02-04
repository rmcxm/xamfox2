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
import Media from "react-media";

import {
  StartPageFooter
} from '../homeP/StartPageFooter.jsx';

import './styles/style.scss';

class About extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {

    return (
      <div >
      <div><NavBarL/></div>

      <div className="brand-about-body">

        <div className="common-flex-top common-flex-row common-flex-center">
            <div className="brand-about-body-card-heading ">What is examfox?
              <div className="brand-about-body-card-content">Examfox is a platform invented to revolutionize learning to help students.<br/><br/>
              We are extremely determined to eliminate horrors of exams.<br/><br/>
              Empowering students all over the globe.
              </div>
            </div>
        </div>

        <Media query="(max-width: 799px)">
                  {matches =>
                    matches ? (

                    <div >

                    <div className="flex-top flex-row common-flex-center mobile-inputs">
                      <div className="brand-about-body-card">Benefits
                        <div className="brand-about-body-card-content">
                          Use examfox to learn in a pleasant manner.<br/><br/>
                          Answering questions, helping students, sharing  etc. provide you a way to learn.<br/><br/>
                          Not only this,
                        </div>
                      </div>
                    </div>
                    <div className="flex-top flex-row common-flex-center mobile-inputs">
                      <div className="brand-about-body-card">Advancements
                        <div className="brand-about-body-card-content">
                        This platform is currently in beta version.<br/><br/>
                        Growing everyday to become friendlier to students.
                        </div>
                      </div>
                    </div>
                    <div className="flex-top flex-row common-flex-center mobile-inputs">
                      <div className="brand-about-body-card">Security
                        <div className="brand-about-body-card-content">
                          We use maximum security to provide safe and secure learning experience to students.
                        </div>
                      </div>
                    </div>
                    <div className="flex-top flex-row common-flex-center mobile-inputs">
                      <div className="brand-about-body-card">Upcoming
                        <div className="brand-about-body-card-content">
                          Secure Authentication,<br/><br/>
                          Dashboard,<br/><br/>
                          Tools
                        </div>
                      </div>
                    </div>




                    </div>
                    ) : (
                    <div>
                    <div className="common-flex-top">
                      <div className="common-flex-column common-flex-left-upper">
                        <div className="brand-about-body-card">Benefits
                          <div className="brand-about-body-card-content">
                            Use examfox to learn in a pleasant manner.<br/><br/>
                            Answering questions, helping students, sharing  etc. provide you a way to learn.<br/><br/>
                            Not only this,
                          </div>
                        </div>
                      </div>

                      <div className="common-flex-column common-flex-left-upper">
                        <div className="brand-about-body-card">Advancements
                          <div className="brand-about-body-card-content">
                          This platform is currently in beta version.<br/><br/>
                          Growing everyday to become friendlier to students.
                          </div>
                        </div>
                      </div>

                      <div className="common-flex-column common-flex-left-upper">
                        <div className="brand-about-body-card">Security
                          <div className="brand-about-body-card-content">
                            We use maximum security to provide safe and secure learning experience to students.
                          </div>
                        </div>
                      </div>

                      <div className="common-flex-column common-flex-left-upper">
                        <div className="brand-about-body-card">Upcoming
                          <div className="brand-about-body-card-content">
                            Secure Authentication,<br/><br/>
                            Dashboard,<br/><br/>
                            Tools
                          </div>
                        </div>
                      </div>

                    </div>


                    </div>
                    )
                  }
                </Media>



      </div>

      <div><StartPageFooter/></div>
      </div>

    );
  }
}

export {
  About
};
