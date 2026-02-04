import React from 'react';
import {connect} from 'react-redux';
import {BrowserRouter,Route,Link} from "react-browser-router";
import ReactDOM from 'react-dom';
//import jQuery from 'jquery';
import {userProfileActions} from '../../actions/userProfileActions.js';
import './styles/style.scss';
import { withRouter } from 'react-router-dom';
import Cookies from 'universal-cookie';

class UserBasicData extends React.Component {
  constructor(props) {
    super(props);
    const cookies = new Cookies();
    this.state = {
      uid: cookies.get('UID') || '',
      fname: '',
      lname: '',
      sex: '',
      location: '',
      title: ''
    };
    this.getUserBasicData     = this.getUserBasicData.bind(this);
    this.onEdit               = this.onEdit.bind(this);
    this.handleCancel         = this.handleCancel.bind(this);
    this.handleChange         = this.handleChange.bind(this);
    this.handleSave           = this.handleSave.bind(this);
    this.handleReset          = this.handleReset.bind(this);
  }

  getUserBasicData() {
    const {dispatch} = this.props;
    const {uid} = this.state;
    //if(isProfileImageSet == true){
    dispatch(userProfileActions.brGetUserBasicData(uid));
    //console.log(" ... ");

    this.setState( (state) => ({
        ...state,
        fname: '',
        lname: '',
        sex: '',
        location: '',
        title: ''
    }) );
    //}
  }
  onEdit(){
    const { firstname, lastname, sex_, location_, title_ } = this.props;
    const {dispatch} = this.props;
    this.setState( (state) => ({
        ...state,
        //isEditProfile: true,
        fname: firstname,
        lname: lastname,
        sex: sex_,
        location: location_,
        title: title_
    }) );
    dispatch(userProfileActions.brEditUserBasicData(true));
  }
  handleCancel(){
    /*this.setState( (state) => ({
        ...state,
        isEditProfile: false
    }) );*/
    const {dispatch} = this.props;
    dispatch(userProfileActions.brCancelUserBasicData(false));
  }
  handleReset(){
    this.setState( (state) => ({
        ...state,
        fname: '',
        lname: '',
        sex: 'N/A',
        location: '',
        title: ''
    }) );
  }
  handleChange(event){
    const { name, value } = event.target;
    //console.log(name,value);
    //const target = event.currentTarget;
    this.setState( (state) => ({
    ...state,
    [name]: value
    }) );
  }
  handleSave(){
    const {dispatch} = this.props;
    const {uid, fname, lname, sex, location, title} = this.state;
    //cs validation
    //console.log(" ... ", uid, fname, lname, sex, location, title);
    dispatch(userProfileActions.brSaveUserBasicData(uid, fname, lname, sex, location, title));
  }
  componentDidMount(){
    this.getUserBasicData();
  }

  componentWillUnmount(){
  }

  componentDidUpdate(){
    //console.log(" ... ");
  }

  render() {
    const { loggedIn, useremail, firstname, lastname, sex_, location_, title_, isEditProfile } = this.props;
    const { fname, lname, sex, location, title } = this.state;

    return (
      loggedIn ?

        <div>
          <div className='user-profile-basic-data-quad'>

          {!isEditProfile &&
          <div className='common-flex-top common-flex-column common-flex-center' style={{width: '100%', height: '100%'}}>
            <div className='common-flex-top common-flex-row common-flex-center' style={{width: '100%'}}>
              <div className='br-profile-basic-data-name' >
                {firstname} {lastname}
              </div>
            </div>

            <div className='common-flex-top common-flex-row common-flex-center' style={{width: '100%'}} >
              <div className='br-profile-basic-data-sex-country' >
                {sex_} / {location_} / {useremail}
              </div>
            </div>

            <div className='common-flex-top common-flex-row common-flex-center' style={{width: '100%'}} >
              <div className='br-profile-basic-data-title' >
                {title_}
              </div>
            </div>

            <div className='common-flex-top common-flex-column common-flex-right ' style={{width: '100%'}}>
              <div className='common-flex-top common-flex-column common-flex-right br-profile-basic-data-edit-button' >

                <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" onClick={this.onEdit}>
                  <path d="M5.5 0c-1.38 0-2.5 1.12-2.5 2.5 0 .32.08.62.19.91l-2.91 2.88c-.39.39-.39 1.05 0 1.44.2.2.46.28.72.28.26 0 .52-.09.72-.28l2.88-2.91c.28.11.58.19.91.19 1.38 0 2.5-1.12 2.5-2.5 0-.16 0-.32-.03-.47l-.97.97h-2v-2l.97-.97c-.15-.03-.31-.03-.47-.03zm-4.5 6.5c.28 0 .5.22.5.5s-.22.5-.5.5-.5-.22-.5-.5.22-.5.5-.5z"
                  />
                </svg>
              </div>
            </div>

          </div>
          }
          {isEditProfile &&
          <div className='common-flex-top common-flex-column common-flex-center' style={{width: '100%', height: '100%'}}>
            <div className='common-flex-top common-flex-row common-flex-center' style={{width: '100%'}}>
              <div className='br-profile-basic-data-name-edit' >
                <input type="text" placeholder="first name" name="fname" value={fname} defaultValue='default' onChange={this.handleChange}/>
                <input type="text" placeholder="last name" name="lname" value={lname} onChange={this.handleChange}/>
              </div>
            </div>

            <div className='common-flex-top common-flex-row common-flex-center' style={{width: '100%'}} >
              <div className='br-profile-basic-data-sex-edit' >
                <label>choose sex
                  <select name="sex" value={sex} onChange={this.handleChange}>
                    <option selected value="N/A"></option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Others">Others</option>
                  </select>
                </label>
              </div>
            </div>

            <div className='common-flex-top common-flex-row common-flex-center' style={{width: '100%'}} >
              <div className='br-profile-basic-data-name-edit' >
                <input type="text" placeholder="location" name="location" value={location} onChange={this.handleChange}/>
              </div>
            </div>

            <div className='common-flex-top common-flex-row common-flex-center' style={{width: '100%'}} >
              <div className='br-profile-basic-data-name-edit' >
                <input type="text" placeholder="title" name="title" value={title} onChange={this.handleChange}/>
              </div>
            </div>

            <div className='common-flex-top common-flex-column common-flex-right ' style={{width: '100%'}} >
              <div className='common-flex-top common-flex-row common-flex-right br-profile-basic-data-save-button' >
                <button onClick={this.handleSave}>Save</button>
                <button onClick={this.handleReset}>Reset</button>
                <button onClick={this.handleCancel}>Cancel</button>
              </div>
            </div>

          </div>
          }

          </div>
        </div>
      : <div></div>

    );
  }
}

function mapStateToProps(state) {
  const { loggedIn } = state.authentication;
  const { isEditProfile, useremail, firstname, lastname, sex_, location_, title_ } = state.userProfileReducer;
  return {
      loggedIn, isEditProfile, useremail, firstname, lastname, sex_, location_, title_
  };
}

const connectedForm = withRouter(connect(mapStateToProps)(UserBasicData));
export { connectedForm as UserBasicData };
