import { createStore, applyMiddleware, combineReducers } from 'redux';
import thunkMiddleware from 'redux-thunk';
import { createLogger } from 'redux-logger';
import { createRedux, createDispatcher, composeStores } from 'redux';

import { users } from '../../homeapp/auth/reducers/UserReducer.js'
import { authentication } from '../../homeapp/auth/reducers/AuthenticationReducer.js'
import { registration } from '../../homeapp/auth/reducers/RegistrationReducer.js'
//import { commonreducer } from '../../homeapp/auth/reducers/CommonReducer.js'
//import { alert } from '../../homeapp/auth/reducers/alertReducer.js'
import { userProfileReducer } from '../profile/reducers/userProfileReducer.js';
import { progressReducer } from '../../common_components/progress/reducers/progressReducer.js';
import { popupsReducer } from '../../common_components/popups/reducers/popupsReducer.js';
import { imageSelectorReducer } from '../../common_components/selectors/reducers/imageSelectorReducer.js';

const loggerMiddleware = createLogger();

export const store = createStore(
  combineReducers({
    authentication, registration,
    users,
    userProfileReducer,
    progressReducer, popupsReducer, imageSelectorReducer
  }),['Use Redux'],
    applyMiddleware(
        thunkMiddleware,
        loggerMiddleware
    )
);
