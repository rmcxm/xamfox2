import React from 'react';
import { Router, Route} from 'react-router-dom';
import { connect } from 'react-redux';
import { HashRouter } from 'react-router-dom';
import { history } from '../../common/history/history.js';

import { App } from '../settings/App/App.jsx';

class MainApp extends React.Component {
  constructor(props) {
    super(props);
  }

render() {
  return (
    <div>
      <HashRouter >
        <App history={history}/>
      </HashRouter>
    </div>
  )
}
}


//const connectedApp = connect(mapStateToProps)(App);
const unConnectedApp = MainApp;
export { unConnectedApp as MainApp };
