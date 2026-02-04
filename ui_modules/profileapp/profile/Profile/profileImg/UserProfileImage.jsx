import React from 'react';
import {connect} from 'react-redux';
import {BrowserRouter,Route,Link} from "react-browser-router";
import ReactDOM from 'react-dom';
//import jQuery from 'jquery';
import Cookies from 'universal-cookie';
import { withRouter } from 'react-router-dom';
import brandConfig from "../../../../../config/brandconfig.js";

import {UserBasicData} from '../profileBasicData/UserBasicData.jsx';
import {userProfileActions} from '../../actions/userProfileActions.js';
import {imageSelectorActions} from '../../../../common_components/selectors/actions/imageSelectorActions.js';

import './styles/style.scss';

class UserProfileImage extends React.Component {
  constructor(props) {
    super(props);
    const cookies = new Cookies();
    this.state = {
      uid: cookies.get('UID') || '',
      profileimgsrc: '',
      isProfileImageSet: false,
      isShowImgContextMenu: false,

      cntxt_fx: 0,
      cntxt_fy: 0
    };
    this.userProfileImgQuadRef    = null;
    this.cntxtMenuRef             = null;

    this.getUserProfileImage      = this.getUserProfileImage.bind(this);
    this.isUserProfileImageSet    = this.isUserProfileImageSet.bind(this);
    this.showContextMenu          = this.showContextMenu.bind(this);
    this.hideContextMenu          = this.hideContextMenu.bind(this);
    this.handleUpload             = this.handleUpload.bind(this);
    this.handleDelete             = this.handleDelete.bind(this);
  }

  isUserProfileImageSet() {
    const {uid} = this.state;
    const {dispatch} = this.props;
    dispatch(userProfileActions.isUserProfileImageSet(uid));
  }
  getUserProfileImage() {
    const {dispatch, isProfileImageSet} = this.props;
    //if(isProfileImageSet == true){
      dispatch(userProfileActions.brGetUserProfileImage());
    //}
  }
  handleUpload() {
    //console.log('handleUpload: ');
    //enable uploader flag, number of images to select(none=max),endpoint
    const {dispatch} = this.props;
    var url = brandConfig.domainURL+'/'+brandConfig.brProfilePicSetURL;
    dispatch(imageSelectorActions.brImageSelectorSetVisibility(true,url));
  }
  handleDelete() {
    //console.log('handleUpload: ');
    //enable uploader flag, number of images to select(none=max),endpoint
    const {dispatch} = this.props;
    var url = brandConfig.domainURL+'/'+brandConfig.brProfilePicDelURL;
    //dispatch(imageSelectorActions.brImageSelectorSetVisibility(true,url));
    dispatch(userProfileActions.brDelProfileImage(url));
  }
  showContextMenu(e){
    //if (this.cntxtMenuRef == null){
    console.log('e: ', e);
    //var path = e.path || (e.composedPath && e.composedPath()); //tbd
    var len = e.path.length;
    for(var i=0; i<len; i++){//explicitOriginalTarget
      if (e.path[i] && e.path[i].className == 'user-profile-image-quadrant'){
        e.preventDefault();
        var userProfileImgQuadRefNode = ReactDOM.findDOMNode(this.userProfileImgQuadRef);
        //var cntxtMenuRefNode          = ReactDOM.findDOMNode(this.cntxtMenuRef);
        //var bodyRect = document.body.getBoundingClientRect();
        var userProfileImgQuadRect  = userProfileImgQuadRefNode.getBoundingClientRect();
        //var cntxtMenuRefNodeRect    = cntxtMenuRefNode.getBoundingClientRect();
        //var userProfileImgQuadTop = elemRect.top; var userProfileImgQuadLeft = elemRect.left;
        //console.log('userProfileImgQuadRect: ', userProfileImgQuadRect);
        const {dispatch} = this.props;
        dispatch(userProfileActions.brShowProfileImgContextMenu(e, userProfileImgQuadRect));
        break;
      }
    }
    //}
  }
  hideContextMenu(e){
    var outsideClick = true;
    console.log('e: ', e);
    for(var i=0; i<8; i++){
      if (e.path[i] && e.path[i].className == 'user-profile-image-quadrant-cntxt-menu'){
        //e.preventDefault();
        outsideClick = false;
        //console.log('e: ', e);
      }
    }
    if(outsideClick && this.cntxtMenuRef != null){//|| e.button == '0' || e.button == '1'
      const {dispatch} = this.props;
      dispatch(userProfileActions.brHideProfileImgContextMenu(e));
    }
  }

  componentDidMount(){
    this.isUserProfileImageSet();
    this.userProfileImgQuadRef && this.userProfileImgQuadRef.addEventListener('contextmenu', this.showContextMenu) ;
    //add events mgr for other mouse clicks
    window.addEventListener('mousedown', this.hideContextMenu);
    this.getUserProfileImage();
  }

  componentWillUnmount(){
    this.userProfileImgQuadRef && this.userProfileImgQuadRef.removeEventListener('contextmenu', this.showContextMenu);
    window.removeEventListener('mousedown', this.hideContextMenu);
  }

  componentDidUpdate(){
    //this.getUserProfileImage();
  }

  render() {
    const { loggedIn, isProfileImageSet, profileimgsrc, isShowImgContextMenu, cntxt_fx, cntxt_fy } = this.props;

    return (

      loggedIn ?

        <div>
          <div ref={(div) => { this.userProfileImgQuadRef = div; }}  className='user-profile-image-quadrant'>
            {isProfileImageSet && <img src={profileimgsrc} alt=''/>}
            {!isProfileImageSet &&
              <div className='user-profile-image-quad-svg'>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 8 8">
                  <path d="M3 0v3h-3v2h3v3h2v-3h3v-2h-3v-3h-2z" />
                </svg>
              </div>
            }
            {isShowImgContextMenu && <div ref={(div) => { this.cntxtMenuRef = div; }} className='user-profile-image-quadrant-cntxt-menu' style={{ left: cntxt_fx, top: cntxt_fy}}>
              <ul>
                <li onClick={this.handleUpload}>Upload Picture</li>
                <li onClick={this.handleDelete}>Remove Picture</li>
              </ul>
            </div>
            }

          </div>
          <UserBasicData/>
        </div>
      : <div></div>

    );
  }
}
/*<circle cx="4" cy="4" r="3" />
<circle cx="4" cy="4" r="2" stroke-width="1" fill='none' />*/
function mapStateToProps(state) {
  const { loggedIn } = state.authentication;
  const { isProfileImageSet, profileimgsrc, isShowImgContextMenu, cntxt_fx, cntxt_fy } = state.userProfileReducer;
  return {
      loggedIn, profileimgsrc, isProfileImageSet, isShowImgContextMenu, cntxt_fx, cntxt_fy
  };
}

const connectedForm = withRouter(connect(mapStateToProps)(UserProfileImage));
export { connectedForm as UserProfileImage };
