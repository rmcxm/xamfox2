import { userConstants } from '../constants/UserConstants.js';

export function registration(state = {}, action) {
  switch (action.type) {
    case userConstants.REGISTER_REQUEST:
      return {
        registeringNewUser: true,
      };
    case userConstants.REGISTER_CONFIRMATION_PENDING:
      return {
        regConfirmtnPending: true
      };
    case userConstants.REGISTER_SUCCESS:
      return {};
    case userConstants.REGISTER_FAILURE:
      return {
        registrationFailed: true
      };
    case userConstants.REGISTER_RESEND_REQUEST:
    return {
        registerResending: true
      };
    
    case userConstants.REGISTER_RESEND_SUCCESS:
    return {
        regResendSuccess: true
      };
    case userConstants.REGISTER_RESEND_FAILURE:
    return {
        regResendFailed: true
      };
    case userConstants.REGISTER_CLEAR:
      return {};

    /*case userConstants.REGISTER_VALID_ERR_ALL:
      return {
        psw_len_invalid: true,
        cpsw_len_invalid: true,
        psw_matches: false
      };
    case userConstants.REGISTER_VALID_ERR_NONE:
    return {
      psw_len_invalid: false,
      cpsw_len_invalid: false,
      psw_matches: true
    };
    case userConstants.REGISTER_VALID_ERR_PSWLEN:
    return {
      psw_len_invalid: true,
      cpsw_len_invalid: false,
      psw_matches: false
    };
    case userConstants.REGISTER_VALID_ERR_CPSWLEN:
    return {
      psw_len_invalid: false,
      cpsw_len_invalid: true,
      psw_matches: false
    };
    case userConstants.REGISTER_VALID_ERR_PSWMATCH:
    return {
      psw_len_invalid: false,
      cpsw_len_invalid: false,
      psw_matches: true
    };*/

    default:
      return state
  }
}
