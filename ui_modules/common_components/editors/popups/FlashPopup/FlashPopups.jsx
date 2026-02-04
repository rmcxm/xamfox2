import React from 'react';
import {connect} from 'react-redux';
import {BrowserRouter, Route, Link} from "react-browser-router";
import ReactDOM from 'react-dom';
import {withRouter} from 'react-router-dom';
import {popupsActions} from '../../actions/popupsActions.js';

import {FlashPopup} from './FlashPopup.jsx';
import './styles/style.scss';

class FlashPopups extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
    popups: []
    }

  }

  componentDidUpdate(){    const { popups } = this.props;

    console.log('i was updated...', popups)

  }


  render() {
    const { popups } = this.props;
    //console.log ('FlashPopups... popups:', popups);
    const popupList = popups ? popups.reverse().map((popup) =>
        <div key={popup.id} >
          <FlashPopup popup={popup} inputRef={el => this.inputElement = el}/>
        </div>

        )
        : []
    //console.log ('FlashPopups... popupList:', popupList);

    //stacked elements
    return (
      <div>
        <div className='br-popups-flash-popups-main-container'>

          {popupList}

        </div>
      </div>
    );
  }
}

function mapStateToProps(state) {
    const { loggedIn } = state.authentication;
    //const { message } = state.alert;
    const { popups } = state.popupsReducer;
    return {
        loggedIn,
        popups
    };
}

const connectedComponent = withRouter(connect(mapStateToProps)(FlashPopups));
export { connectedComponent as FlashPopups };
