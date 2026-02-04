import { createStore, applyMiddleware, combineReducers } from 'redux';
import thunkMiddleware from 'redux-thunk';
import { createLogger } from 'redux-logger';
import { createRedux, createDispatcher, composeStores } from 'redux';

import { users } from '../auth/reducers/UserReducer.js'
import { authentication } from '../auth/reducers/AuthenticationReducer.js'
import { registration } from '../auth/reducers/RegistrationReducer.js'
//import { commonreducer } from '../auth/reducers/CommonReducer.js'
//import { alert } from '../auth/reducers/alertReducer.js'
//import { userProfileReducer } from '../User/reducers/userProfileReducer.js';
import { progressReducer } from '../../common_components/progress/reducers/progressReducer.js';
import { popupsReducer } from '../../common_components/popups/reducers/popupsReducer.js';

const loggerMiddleware = createLogger();

export const store = createStore(
  combineReducers({
    authentication, registration,
    users, progressReducer, popupsReducer
  }),['Use Redux'],
    applyMiddleware(
        thunkMiddleware,
        loggerMiddleware
    )
);
