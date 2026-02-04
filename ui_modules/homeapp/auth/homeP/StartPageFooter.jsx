import React from 'react';
import {
    BrowserRouter,
    Route,
    Link
} from "react-browser-router";
import './styles/StartPFooter.scss';
import { withRouter } from 'react-router-dom';

class StartPageFooter extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <div className="brand-footer">
      <div className="flex-grid-footer">
      <div className="content">
      <div className="link-s">
      <div className="align-left"> <Link to="/about" style={{ textDecoration: 'none' }}>about</Link> <Link to="/faqs" style={{ textDecoration: 'none' }}>faqs</Link> <a href="#">  roadmap</a> <a href="#">  license</a> <a href="#">  careers</a> <a href="#">  help</a> <a href="#">  credits</a> </div>
      <div className="align-right"><a href="#">  Twitter</a><a href="#">Facebook</a></div>
      </div>
      <address>
<br/>
Visit us at:<br/>
xamfox.com<br/>
62 Yukon Street<br/>
Neenah, WI 54956,USA
</address>
      <div className="align-center">
      Xamfox © 2017
      </div>
      </div>
      </div>
    </div>
    )
  }
};

const cStartPageFooter = withRouter(StartPageFooter);
export {
  cStartPageFooter as StartPageFooter
};
