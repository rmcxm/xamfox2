import React from 'react';
import '../../common/styles/common.css';
import './CSSStartPageBody.css';

class StartPageBody extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <div class="bgimage marginstartbody"><span>

      <div class="row container centered">

      <blockquote ><q><i>
      I no have education. I have inspiration. If I was educated, I would be a damn fool.
      </i></q></blockquote>-Bob Marley

      </div>

      <div class="row container centered">
      Welcome to<br/>
      <h1>XAMFOX</h1><br/>
      A Social Media Platform for millennial students
      </div>

      <div class="row container centered">
      A friend after your friends. Life saver.
      </div>

      <div class="row text-center">
      To get Started, sign up here.
      </div>

      <div class="row">
      <p>So To get Started, sign up here.</p>
      </div>


    <div><img src="open-iconic/png/person.png" alt="person"/></div>
    </span>
    </div>
    )
  }
};

export {
  StartPageBody
};
