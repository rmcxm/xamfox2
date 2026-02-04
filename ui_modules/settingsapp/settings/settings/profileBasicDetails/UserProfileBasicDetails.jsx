import React from 'react';
import { connect } from 'react-redux';
import { BrowserRouter, Route, Link } from "react-browser-router";
import ReactDOM from 'react-dom';
import {userProfileActions} from '../../actions/userProfileActions.js';
import './styles/style.scss';
import { withRouter } from 'react-router-dom';
import Cookies from 'universal-cookie';

class UserProfileBasicDetails extends React.Component {

  constructor(props) {
    super(props);
    const cookies = new Cookies();
    this.state = {
      isProfile: true,
      isActivity: false,
      isFriends: false,

      uid: cookies.get('UID') || '',
      summary: '',
      experiences: [ {
                        Id: '',
                        Title: '',
                        Organization: '',
                        Description: '',
                        Location: '',
                        FromDate: '',
                        ToDate: '',
                        Current: ''
                     }
      ],
      educations: [ {
                        Id: '',
                        School: '',
                        Degree: '',
                        Majors: '',
                        Activities: '',
                        Description: '',
                        Grade: '',
                        FromDate: '',
                        ToDate: '',
                        Current: ''
                     }
      ],
      contributions: [ {
                        Id: '',
                        Field: '',
                        Society: '',
                        Description: '',
                        FromDate: '',
                        ToDate: '',
                        Current: ''
                     }
      ],
      projects: [ {
                        Id: '',
                        Title: '',
                        URL: '',
                        TeamSize: '',
                        Team: '',
                        Supervisors: '',
                        Description: '',
                        Grade: '',
                        FromDate: '',
                        ToDate: '',
                        Current: ''
                     }
      ],
      achievements: [ {
                        Id: '',
                        Type: '',
                        Name: '',
                        Score: '',
                        Description: '',
                        FromDate: '',
                        ToDate: ''
                     }
      ]
    };
    this.userProfileDetailsCareerRef    = null;
    this.userProfileDetailsEduRef    = null;
    this.userProfileDetailsContribRef    = null;
    this.userProfileDetailsProjRef    = null;
    this.userProfileDetailsAchievementRef    = null;

    this.handleChangeSumm                = this.handleChangeSumm.bind(this);

    this.viewProfile                    = this.viewProfile.bind(this);
    this.editProfile                    = this.editProfile.bind(this);
    this.viewActivity                   = this.viewActivity.bind(this);
    this.viewFriends                    = this.viewFriends.bind(this);

    this.addExperience                  = this.addExperience.bind(this);
    this.renderExperiences              = this.renderExperiences.bind(this);
    this.addExp                         = this.addExp.bind(this);
    this.handleChangeExp                = this.handleChangeExp.bind(this);
    this.onClickDelExp                  = this.onClickDelExp.bind(this);

    this.addEducation                   = this.addEducation.bind(this);
    this.renderEducations               = this.renderEducations.bind(this);
    this.addEdu                         = this.addEdu.bind(this);
    this.handleChangeEdu                = this.handleChangeEdu.bind(this);
    this.onClickDelEdu                  = this.onClickDelEdu.bind(this);

    this.addProject                  = this.addProject.bind(this);
    this.renderProjects              = this.renderProjects.bind(this);
    this.addProj                         = this.addProj.bind(this);
    this.handleChangeProj                = this.handleChangeProj.bind(this);
    this.onClickDelProj                  = this.onClickDelProj.bind(this);

    this.addContribution                  = this.addContribution.bind(this);
    this.renderContributions              = this.renderContributions.bind(this);
    this.addContrib                         = this.addContrib.bind(this);
    this.handleChangeContrib                = this.handleChangeContrib.bind(this);
    this.onClickDelContrib                  = this.onClickDelContrib.bind(this);

    this.addAchievement                  = this.addAchievement.bind(this);
    this.renderAchievements              = this.renderAchievements.bind(this);
    this.addAch                         = this.addAch.bind(this);
    this.handleChangeAch                = this.handleChangeAch.bind(this);
    this.onClickDelAch                  = this.onClickDelAch.bind(this);

    this.getUserBasicDetails            = this.getUserBasicDetails.bind(this);
    this.onSave                         = this.onSave.bind(this);
    this.onCancel                         = this.onCancel.bind(this);

  }

  viewProfile(){
    const {dispatch} = this.props;
    dispatch(userProfileActions.brCancelUserBasicData(false))
    this.setState( (state) => ({
        ...state,
        isProfile: true,
        isActivity: false,
        isFriends: false
    }) );
  }

  editProfile(){
    const { summary_, experiences_, educations_, projects_, contributions_, achievements_ } = this.props;
    var newexperiences = (experiences_ && experiences_.length) ? [ ...experiences_,
                    {
                      Id: '',
                      Title: '',
                      Organization: '',
                      Description: '',
                      Location: '',
                      FromDate: '',
                      ToDate: '',
                      Current: ''
                   }
    ] : [
                    {
                      Id: '',
                      Title: '',
                      Organization: '',
                      Description: '',
                      Location: '',
                      FromDate: '',
                      ToDate: '',
                      Current: ''
                   }
    ]

    var neweducations = (educations_ && educations_.length) ? [ ...educations_,
                    {
                      Id: '',
                      School: '',
                      Degree: '',
                      Majors: '',
                      Activities: '',
                      Description: '',
                      Grade: '',
                      FromDate: '',
                      ToDate: '',
                      Current: ''
                   }
                  ] : [
                    {
                      Id: '',
                      School: '',
                      Degree: '',
                      Majors: '',
                      Activities: '',
                      Description: '',
                      Grade: '',
                      FromDate: '',
                      ToDate: '',
                      Current: ''
                   }
    ]
    var newcontributions = (contributions_ && contributions_.length) ? [ ...contributions_,
                    {
                      Id: '',
                      Field: '',
                      Society: '',
                      Description: '',
                      FromDate: '',
                      ToDate: '',
                      Current: ''
                   }
    ] : [
                    {
                      Id: '',
                      Field: '',
                      Society: '',
                      Description: '',
                      FromDate: '',
                      ToDate: '',
                      Current: ''
                   }
    ]
    var newprojects = (projects_ && projects_.length) ? [ ...projects_,
                    {
                      Id: '',
                      Title: '',
                      URL: '',
                      TeamSize: '',
                      Team: '',
                      Supervisors: '',
                      Description: '',
                      Grade: '',
                      FromDate: '',
                      ToDate: '',
                      Current: ''
                   }
    ] : [
                    {
                      Id: '',
                      Title: '',
                      URL: '',
                      TeamSize: '',
                      Team: '',
                      Supervisors: '',
                      Description: '',
                      Grade: '',
                      FromDate: '',
                      ToDate: '',
                      Current: ''
                   }
    ]
    var newachievements = (achievements_ && achievements_.length) ? [ ...achievements_,
                    {
                      Id: '',
                      Type: '',
                      Name: '',
                      Score: '',
                      Description: '',
                      FromDate: '',
                      ToDate: ''
                   }
    ] : [
                    {
                      Id: '',
                      Type: '',
                      Name: '',
                      Score: '',
                      Description: '',
                      FromDate: '',
                      ToDate: ''
                   }
    ]

    const {dispatch} = this.props;
    dispatch(userProfileActions.brUserExpRendered(false));
    dispatch(userProfileActions.brUserEduRendered(false));
    dispatch(userProfileActions.brUserProjRendered(false));
    dispatch(userProfileActions.brUserContribRendered(false));
    dispatch(userProfileActions.brUserAchRendered(false));

    //set state with props
    this.setState( (state) => ({
        ...state,
        isProfile: true,
        isActivity: false,
        isFriends: false,
        summary: summary_,
        experiences: newexperiences,
        contributions: newcontributions,
        educations: neweducations,
        achievements: newachievements,
        projects: newprojects
    }) );

    dispatch(userProfileActions.brUserProfileBasicDetailsEdit(true));
  }

  viewActivity(){
    this.setState( (state) => ({
        ...state,
        isProfile: false,
        isActivity: true,
        isFriends: false
    }) );
    const {dispatch} = this.props;
    dispatch(userProfileActions.brCancelUserBasicDetails(false))
  }

  viewFriends(){
    this.setState( (state) => ({
        ...state,
        isProfile: false,
        isActivity: false,
        isFriends: true
    }) );
    const {dispatch} = this.props;
    dispatch(userProfileActions.brCancelUserBasicDetails(false))
  }
  getUserBasicDetails() {
    const {dispatch} = this.props;
    const {uid} = this.state;
    //if(isProfileImageSet == true){
    dispatch(userProfileActions.brGetUserBasicDetails(uid));
    //console.log(" ... ");

    /*this.setState( (state) => ({
        ...state,
        fname: '',
        lname: '',
        sex: '',
        location: '',
        title: ''
    }) );*/
    //}
  }
  renderExperiences(){
    const {experiences} = this.state;
    console.log('renderExperiences() ',experiences);
    //render props
    var len = 0;
    if (experiences && experiences.length > 0){
      len = experiences.length - 1;
    }
    for (var i=0; i<len; i++){
      console.log('renderExperiences() ',i);
      this.addExp(experiences[i].Id, i, this.handleChangeExp, this.onClickDelExp, experiences);
    }
    const {dispatch} = this.props;
    dispatch(userProfileActions.brUserExpRendered(true));
  }

  renderEducations(){
    const {educations} = this.state;
    console.log('renderEducations() ',educations);
    //render props
    var len = 0;
    if (educations && educations.length > 0){
      len = educations.length - 1;
    }
    for (var i=0; i<len; i++){
      console.log('renderEducations() ',i);
      this.addEdu(educations[i].Id, i, this.handleChangeEdu, this.onClickDelEdu, educations);
    }
    const {dispatch} = this.props;
    dispatch(userProfileActions.brUserEduRendered(true));
  }

  renderProjects(){
    const {projects} = this.state;
    console.log('renderProjects() ',projects);
    //render props
    var len = 0;
    if (projects && projects.length > 0){
      len = projects.length - 1;
    }
    for (var i=0; i<len; i++){
      console.log('renderProjects() ',i);
      this.addProj(projects[i].Id, i, this.handleChangeProj, this.onClickDelProj, projects);
    }
    const {dispatch} = this.props;
    dispatch(userProfileActions.brUserProjRendered(true));
  }

  renderContributions(){
    const {contributions} = this.state;
    console.log('renderContribution() ',contributions);
    //render props
    var len = 0;
    if (contributions && contributions.length > 0){
      len = contributions.length - 1;
    }
    for (var i=0; i<len; i++){
      console.log('renderContributions() ',i);
      this.addContrib(contributions[i].Id, i, this.handleChangeContrib, this.onClickDelContrib, contributions);
    }
    const {dispatch} = this.props;
    dispatch(userProfileActions.brUserContribRendered(true));
  }

  renderAchievements(){
    const {achievements} = this.state;
    console.log('renderAchievements() ',achievements);
    //render props
    var len = 0;
    if (achievements && achievements.length > 0){
      len = achievements.length - 1;
    }
    for (var i=0; i<len; i++){
      console.log('renderAchievements() ',i);
      this.addAch(achievements[i].Id, i, this.handleChangeAch, this.onClickDelAch, achievements);
    }
    const {dispatch} = this.props;
    dispatch(userProfileActions.brUserAchRendered(true));
  }

  addExperience(e){
    const { experiences } = this.state;
    console.log(experiences)
    var len = 0, maxid = 0, elemid = 0;
    if ( this.userProfileDetailsCareerRef ){
      //add rendered saved exp class length too, id will be max value
      len = this.userProfileDetailsCareerRef.getElementsByClassName('br-profile-details-career-elem').length;
      for (var i=0; i<len; i++){
        elemid = parseInt(this.userProfileDetailsCareerRef.getElementsByClassName('br-profile-details-career-elem')[i].id.split('-')[1]);
        if (elemid > maxid){
          maxid = elemid;
        }
        console.log(len,elemid, maxid,(this.userProfileDetailsCareerRef.getElementsByClassName('br-profile-details-career-elem')[i].id));
      }
      experiences[len].Id = maxid+1;
    }
    console.log(experiences, len);

    var experience = {
      Id: '',
      Title: '',
      Organization: '',
      Description: '',
      Location: '',
      FromDate: '',
      ToDate: '',
      Current: ''
    }
    this.setState( (state) => ({
        ...state,
        experiences: [ ...state.experiences,
                      experience
        ]
    }) );

    var newelemid               = maxid+1;
    console.log(elemid, maxid,newelemid);
    this.addExp(newelemid, len, this.handleChangeExp, this.onClickDelExp, experiences);
  }

  addEducation(e){
    const { educations } = this.state;
    console.log(educations)
    var len = 0, maxid = 0, elemid = 0;
    if ( this.userProfileDetailsEduRef ){
      //add rendered saved exp class length too, id will be max value
      len = this.userProfileDetailsEduRef.getElementsByClassName('br-profile-details-career-elem').length;
      for (var i=0; i<len; i++){
        elemid = parseInt(this.userProfileDetailsEduRef.getElementsByClassName('br-profile-details-career-elem')[i].id.split('-')[1]);
        if (elemid > maxid){
          maxid = elemid;
        }
        console.log(len,elemid, maxid,(this.userProfileDetailsEduRef.getElementsByClassName('br-profile-details-career-elem')[i].id));
      }
      educations[len].Id = maxid+1;
    }
    console.log(educations, len);

    var education = {
      Id: '',
      School: '',
      Degree: '',
      Majors: '',
      Activities: '',
      Description: '',
      Grade: '',
      FromDate: '',
      ToDate: '',
      Current: ''
   }
    this.setState( (state) => ({
        ...state,
        educations: [ ...state.educations,
                      education
        ]
    }) );

    var newelemid               = maxid+1;
    console.log(elemid, maxid,newelemid);
    this.addEdu(newelemid, len, this.handleChangeEdu, this.onClickDelEdu, educations);
  }

  addProject(e){
    const { projects } = this.state;
    console.log(projects)
    var len = 0, maxid = 0, elemid = 0;
    if ( this.userProfileDetailsProjRef ){
      //add rendered saved exp class length too, id will be max value
      len = this.userProfileDetailsProjRef.getElementsByClassName('br-profile-details-career-elem').length;
      for (var i=0; i<len; i++){
        elemid = parseInt(this.userProfileDetailsProjRef.getElementsByClassName('br-profile-details-career-elem')[i].id.split('-')[1]);
        if (elemid > maxid){
          maxid = elemid;
        }
        console.log(len,elemid, maxid,(this.userProfileDetailsProjRef.getElementsByClassName('br-profile-details-career-elem')[i].id));
      }
      projects[len].Id = maxid+1;
    }
    console.log(projects, len);

    var project = {
      Id: '',
      Title: '',
      URL: '',
      TeamSize: '',
      Team: '',
      Supervisors: '',
      Description: '',
      Grade: '',
      FromDate: '',
      ToDate: '',
      Current: ''
   }
    this.setState( (state) => ({
        ...state,
        projects: [ ...state.projects,
                      project
        ]
    }) );

    var newelemid               = maxid+1;
    console.log(elemid, maxid,newelemid);
    this.addProj(newelemid, len, this.handleChangeProj, this.onClickDelProj, projects);
  }

  addContribution(e){
    const { contributions } = this.state;
    console.log(contributions)
    var len = 0, maxid = 0, elemid = 0;
    if ( this.userProfileDetailsContribRef ){
      //add rendered saved exp class length too, id will be max value
      len = this.userProfileDetailsContribRef.getElementsByClassName('br-profile-details-career-elem').length;
      for (var i=0; i<len; i++){
        elemid = parseInt(this.userProfileDetailsContribRef.getElementsByClassName('br-profile-details-career-elem')[i].id.split('-')[1]);
        if (elemid > maxid){
          maxid = elemid;
        }
        console.log(len,elemid, maxid,(this.userProfileDetailsContribRef.getElementsByClassName('br-profile-details-career-elem')[i].id));
      }
      contributions[len].Id = maxid+1;
    }
    console.log(contributions, len);

    var contribution = {
      Id: '',
      Field: '',
      Society: '',
      Description: '',
      FromDate: '',
      ToDate: '',
      Current: ''
   }
    this.setState( (state) => ({
        ...state,
        contributions: [ ...state.contributions,
                      contribution
        ]
    }) );

    var newelemid               = maxid+1;
    console.log(elemid, maxid,newelemid);
    this.addContrib(newelemid, len, this.handleChangeContrib, this.onClickDelContrib, contributions);
  }

  addAchievement(e){
    const { achievements } = this.state;
    console.log(achievements)
    var len = 0, maxid = 0, elemid = 0;
    if ( this.userProfileDetailsAchievementRef ){
      //add rendered saved exp class length too, id will be max value
      len = this.userProfileDetailsAchievementRef.getElementsByClassName('br-profile-details-career-elem').length;
      for (var i=0; i<len; i++){
        elemid = parseInt(this.userProfileDetailsAchievementRef.getElementsByClassName('br-profile-details-career-elem')[i].id.split('-')[1]);
        if (elemid > maxid){
          maxid = elemid;
        }
        console.log(len,elemid, maxid,(this.userProfileDetailsAchievementRef.getElementsByClassName('br-profile-details-career-elem')[i].id));
      }
      achievements[len].Id = maxid+1;
    }
    console.log(achievements, len);

    var achievement = {
                      Id: '',
                      Type: '',
                      Name: '',
                      Score: '',
                      Description: '',
                      FromDate: '',
                      ToDate: ''
                   }
    this.setState( (state) => ({
        ...state,
        achievements: [ ...state.achievements,
                      achievement
        ]
    }) );

    var newelemid               = maxid+1;
    console.log(elemid, maxid,newelemid);
    this.addAch(newelemid, len, this.handleChangeAch, this.onClickDelAch, achievements);
  }

  addExp(divId, stateId, onchange, ondel, experiences){
    var divExp                  = document.createElement("div");
    divExp.className            = "br-profile-details-career-elem";

    var headPos                 = document.createElement("h3");
    headPos.innerHTML           = "Experience";
    divExp.appendChild(headPos);

    var labelPos                = document.createElement("LABEL");
    labelPos.innerHTML          = "Job Title";
    var inputPos                = document.createElement("input");
    inputPos.type               = "text";
    inputPos.setAttribute("id", "Title-"+divId.toString());
    inputPos.name               = "Title";
    inputPos.value              = experiences[stateId].Title;
    inputPos.onchange           = onchange;

    divExp.appendChild(labelPos);
    divExp.appendChild(inputPos);

    var labelOrg                = document.createElement("LABEL");
    labelOrg.innerHTML          = "Organization";
    var inputOrg                = document.createElement("input");
    inputOrg.type               = "text";
    inputOrg.name               = "Organization";
    inputOrg.setAttribute("id", "Organization-"+divId.toString());
    inputOrg.value              = experiences[stateId].Organization;
    inputOrg.onchange           = onchange;

    divExp.appendChild(labelOrg);
    divExp.appendChild(inputOrg);

    var labelDesc                 = document.createElement("LABEL");
    labelDesc.innerHTML           = "Description";
    var inputDesc                 = document.createElement("textarea");
    //inputDesc.type                = "textField";
    inputDesc.name                = "Description";
    inputDesc.style.height        = '15vh';
    inputDesc.style.width         = '70%';
    inputDesc.setAttribute("id", "Description-"+divId.toString());
    inputDesc.value               = experiences[stateId].Description;
    inputDesc.onchange            = onchange;
    divExp.appendChild(labelDesc);
    divExp.appendChild(inputDesc);

    var labelLoc                = document.createElement("LABEL");
    labelLoc.innerHTML          = "Location";
    var inputLoc                = document.createElement("input");
    inputLoc.type               = "text";
    inputLoc.name               = "Location";
    inputLoc.setAttribute("id", "Location-"+divId.toString());
    inputLoc.value              = experiences[stateId].Location;
    inputLoc.onchange            = onchange;
    divExp.appendChild(labelLoc);
    divExp.appendChild(inputLoc);

    var labelFromDate                 = document.createElement("LABEL");
    labelFromDate.innerHTML           = "From";
    var inputFromDate                = document.createElement("input");
    inputFromDate.type               = "date";
    inputFromDate.name               = "FromDate";
    inputFromDate.setAttribute("id", "FromDate-"+divId.toString());
    inputFromDate.value               = experiences[stateId].FromDate;
    inputFromDate.onchange            = onchange;
    divExp.appendChild(labelFromDate);
    divExp.appendChild(inputFromDate);

    var labelToDate                 = document.createElement("LABEL");
    labelToDate.innerHTML           = "To";
    var inputToDate                = document.createElement("input");
    inputToDate.type               = "date";
    inputToDate.name               = "ToDate";
    inputToDate.setAttribute("id", "ToDate-"+divId.toString());
    inputToDate.value              = experiences[stateId].ToDate;
    inputToDate.onchange            = onchange;
    divExp.appendChild(labelToDate);
    divExp.appendChild(inputToDate);

    var labelIsCurrentExp                = document.createElement("LABEL");
    labelIsCurrentExp.innerHTML          = "Currently Working here";
    var inputIsCurrentExp                = document.createElement("input");
    inputIsCurrentExp.type               = "checkbox";
    inputIsCurrentExp.name               = "Current";
    inputIsCurrentExp.checked              = experiences[stateId].Current
    inputIsCurrentExp.setAttribute("id", "Current-"+divId.toString());
    inputIsCurrentExp.onchange           = onchange;
    var divIsCurrentExp                  = document.createElement("div");
    divIsCurrentExp.className            = "br-profile-details-career-elem-label";
    divIsCurrentExp.appendChild(inputIsCurrentExp);
    divIsCurrentExp.appendChild(labelIsCurrentExp);
    divExp.appendChild(divIsCurrentExp);

    var delPos                  = document.createElement("a");
    delPos.innerHTML            = "Delete";
    delPos.onclick              = ondel;
    delPos.href = "javascript:void(0);";
    delPos.setAttribute("id", "Delete-"+divId.toString());
    divExp.setAttribute("id", "divExp-"+divId.toString());

    divExp.appendChild(delPos);
    this.userProfileDetailsCareerRef && this.userProfileDetailsCareerRef.appendChild(divExp);

  }

  addEdu(divId, stateId, onchange, ondel, educations){
    var divExp                  = document.createElement("div");
    divExp.className            = "br-profile-details-career-elem";

    var headPos                 = document.createElement("h3");
    headPos.innerHTML           = "Education";
    divExp.appendChild(headPos);

    var labelSch                = document.createElement("LABEL");
    labelSch.innerHTML          = "School";
    var inputSch                = document.createElement("input");
    inputSch.type               = "text";
    inputSch.setAttribute("id", "School-"+divId.toString());
    inputSch.name               = "School";
    inputSch.value              = educations[stateId].School;
    inputSch.onchange           = onchange;

    divExp.appendChild(labelSch);
    divExp.appendChild(inputSch);

    var labelDeg                = document.createElement("LABEL");
    labelDeg.innerHTML          = "Degree";
    var inputDeg                = document.createElement("input");
    inputDeg.type               = "text";
    inputDeg.name               = "Degree";
    inputDeg.setAttribute("id", "Degree-"+divId.toString());
    inputDeg.value              = educations[stateId].Degree;
    inputDeg.onchange           = onchange;

    divExp.appendChild(labelDeg);
    divExp.appendChild(inputDeg);

    var labelMaj                = document.createElement("LABEL");
    labelMaj.innerHTML          = "Majors";
    var inputMaj                = document.createElement("input");
    inputMaj.type               = "text";
    inputMaj.name               = "Majors";
    inputMaj.setAttribute("id", "Majors-"+divId.toString());
    inputMaj.value              = educations[stateId].Majors;
    inputMaj.onchange           = onchange;

    divExp.appendChild(labelMaj);
    divExp.appendChild(inputMaj);

    var labelAct                = document.createElement("LABEL");
    labelAct.innerHTML          = "Activities";
    var inputAct                = document.createElement("input");
    inputAct.type               = "text";
    inputAct.name               = "Activities";
    inputAct.setAttribute("id", "Activities-"+divId.toString());
    inputAct.value              = educations[stateId].Activities;
    inputAct.onchange           = onchange;

    divExp.appendChild(labelAct);
    divExp.appendChild(inputAct);

    var labelGrade                = document.createElement("LABEL");
    labelGrade.innerHTML          = "Grade";
    var inputGrade                = document.createElement("input");
    inputGrade.type               = "text";
    inputGrade.name               = "Grade";
    inputGrade.setAttribute("id", "Grade-"+divId.toString());
    inputGrade.value              = educations[stateId].Grade;
    inputGrade.onchange           = onchange;

    divExp.appendChild(labelGrade);
    divExp.appendChild(inputGrade);

    var labelDesc                 = document.createElement("LABEL");
    labelDesc.innerHTML           = "Description";
    var inputDesc                 = document.createElement("textarea");
    //inputDesc.type                = "textField";
    inputDesc.name                = "Description";
    inputDesc.style.height        = '15vh';
    inputDesc.style.width         = '70%';
    inputDesc.setAttribute("id", "Description-"+divId.toString());
    inputDesc.value               = educations[stateId].Description;
    inputDesc.onchange            = onchange;
    divExp.appendChild(labelDesc);
    divExp.appendChild(inputDesc);

    var labelFromDate                 = document.createElement("LABEL");
    labelFromDate.innerHTML           = "From";
    var inputFromDate                = document.createElement("input");
    inputFromDate.type               = "date";
    inputFromDate.name               = "FromDate";
    inputFromDate.setAttribute("id", "FromDate-"+divId.toString());
    inputFromDate.value               = educations[stateId].FromDate;
    inputFromDate.onchange            = onchange;
    divExp.appendChild(labelFromDate);
    divExp.appendChild(inputFromDate);

    var labelToDate                 = document.createElement("LABEL");
    labelToDate.innerHTML           = "To";
    var inputToDate                = document.createElement("input");
    inputToDate.type               = "date";
    inputToDate.name               = "ToDate";
    inputToDate.setAttribute("id", "ToDate-"+divId.toString());
    inputToDate.value              = educations[stateId].ToDate;
    inputToDate.onchange            = onchange;
    divExp.appendChild(labelToDate);
    divExp.appendChild(inputToDate);

    var labelIsCurrentExp                = document.createElement("LABEL");
    labelIsCurrentExp.innerHTML          = "Current";
    var inputIsCurrentExp                = document.createElement("input");
    inputIsCurrentExp.type               = "checkbox";
    inputIsCurrentExp.name               = "Current";
    inputIsCurrentExp.checked              = educations[stateId].Current
    inputIsCurrentExp.setAttribute("id", "Current-"+divId.toString());
    inputIsCurrentExp.onchange           = onchange;
    var divIsCurrentExp                  = document.createElement("div");
    divIsCurrentExp.className            = "br-profile-details-career-elem-label";
    divIsCurrentExp.appendChild(inputIsCurrentExp);
    divIsCurrentExp.appendChild(labelIsCurrentExp);
    divExp.appendChild(divIsCurrentExp);

    var delPos                  = document.createElement("a");
    delPos.innerHTML            = "Delete";
    delPos.onclick              = ondel;
    delPos.href = "javascript:void(0);";
    delPos.setAttribute("id", "Delete-"+divId.toString());
    divExp.setAttribute("id", "divExp-"+divId.toString());

    divExp.appendChild(delPos);
    this.userProfileDetailsEduRef && this.userProfileDetailsEduRef.appendChild(divExp);
  }

  addProj(divId, stateId, onchange, ondel, projects){
    var divExp                  = document.createElement("div");
    divExp.className            = "br-profile-details-career-elem";

    var headPos                 = document.createElement("h3");
    headPos.innerHTML           = "Project";
    divExp.appendChild(headPos);

    var labelTitle                = document.createElement("LABEL");
    labelTitle.innerHTML          = "Project Title";
    var inputTitle                = document.createElement("input");
    inputTitle.type               = "text";
    inputTitle.setAttribute("id", "Title-"+divId.toString());
    inputTitle.name               = "Title";
    inputTitle.value              = projects[stateId].Title;
    inputTitle.onchange           = onchange;

    divExp.appendChild(labelTitle);
    divExp.appendChild(inputTitle);

    var labelURL                = document.createElement("LABEL");
    labelURL.innerHTML          = "URL";
    var inputURL                = document.createElement("input");
    inputURL.type               = "text";
    inputURL.name               = "URL";
    inputURL.setAttribute("id", "URL-"+divId.toString());
    inputURL.value              = projects[stateId].URL;
    inputURL.onchange           = onchange;

    divExp.appendChild(labelURL);
    divExp.appendChild(inputURL);

    var labelTeamSize                = document.createElement("LABEL");
    labelTeamSize.innerHTML          = "Team Size";
    var inputTeamSize                = document.createElement("input");
    inputTeamSize.type               = "text";
    inputTeamSize.name               = "TeamSize";
    inputTeamSize.setAttribute("id", "TeamSize-"+divId.toString());
    inputTeamSize.value              = projects[stateId].TeamSize;
    inputTeamSize.onchange           = onchange;

    divExp.appendChild(labelTeamSize);
    divExp.appendChild(inputTeamSize);

    var labelMembers                = document.createElement("LABEL");
    labelMembers.innerHTML          = "Team Members";
    var inputMembers                = document.createElement("input");
    inputMembers.type               = "text";
    inputMembers.name               = "Team";
    inputMembers.setAttribute("id", "Team-"+divId.toString());
    inputMembers.value              = projects[stateId].Team;
    inputMembers.onchange           = onchange;

    divExp.appendChild(labelMembers);
    divExp.appendChild(inputMembers);

    var labelSupervisors                = document.createElement("LABEL");
    labelSupervisors.innerHTML          = "Supervisors";
    var inputSupervisors                = document.createElement("input");
    inputSupervisors.type               = "text";
    inputSupervisors.name               = "Supervisors";
    inputSupervisors.setAttribute("id", "Supervisors-"+divId.toString());
    inputSupervisors.value              = projects[stateId].Supervisors;
    inputSupervisors.onchange           = onchange;

    divExp.appendChild(labelSupervisors);
    divExp.appendChild(inputSupervisors);

    var labelGrade                = document.createElement("LABEL");
    labelGrade.innerHTML          = "Grade";
    var inputGrade                = document.createElement("input");
    inputGrade.type               = "text";
    inputGrade.name               = "Grade";
    inputGrade.setAttribute("id", "Grade-"+divId.toString());
    inputGrade.value              = projects[stateId].Grade;
    inputGrade.onchange           = onchange;

    divExp.appendChild(labelGrade);
    divExp.appendChild(inputGrade);

    var labelDesc                 = document.createElement("LABEL");
    labelDesc.innerHTML           = "Description";
    var inputDesc                 = document.createElement("textarea");
    //inputDesc.type                = "textField";
    inputDesc.name                = "Description";
    inputDesc.style.height        = '15vh';
    inputDesc.style.width         = '70%';
    inputDesc.setAttribute("id", "Description-"+divId.toString());
    inputDesc.value               = projects[stateId].Description;
    inputDesc.onchange            = onchange;
    divExp.appendChild(labelDesc);
    divExp.appendChild(inputDesc);

    var labelFromDate                 = document.createElement("LABEL");
    labelFromDate.innerHTML           = "From";
    var inputFromDate                = document.createElement("input");
    inputFromDate.type               = "date";
    inputFromDate.name               = "FromDate";
    inputFromDate.setAttribute("id", "FromDate-"+divId.toString());
    inputFromDate.value               = projects[stateId].FromDate;
    inputFromDate.onchange            = onchange;
    divExp.appendChild(labelFromDate);
    divExp.appendChild(inputFromDate);

    var labelToDate                 = document.createElement("LABEL");
    labelToDate.innerHTML           = "To";
    var inputToDate                = document.createElement("input");
    inputToDate.type               = "date";
    inputToDate.name               = "ToDate";
    inputToDate.setAttribute("id", "ToDate-"+divId.toString());
    inputToDate.value              = projects[stateId].ToDate;
    inputToDate.onchange            = onchange;
    divExp.appendChild(labelToDate);
    divExp.appendChild(inputToDate);

    var labelIsCurrentExp                = document.createElement("LABEL");
    labelIsCurrentExp.innerHTML          = "Current";
    var inputIsCurrentExp                = document.createElement("input");
    inputIsCurrentExp.type               = "checkbox";
    inputIsCurrentExp.name               = "Current";
    inputIsCurrentExp.checked              = projects[stateId].Current
    inputIsCurrentExp.setAttribute("id", "Current-"+divId.toString());
    inputIsCurrentExp.onchange           = onchange;
    var divIsCurrentExp                  = document.createElement("div");
    divIsCurrentExp.className            = "br-profile-details-career-elem-label";
    divIsCurrentExp.appendChild(inputIsCurrentExp);
    divIsCurrentExp.appendChild(labelIsCurrentExp);
    divExp.appendChild(divIsCurrentExp);

    var delPos                  = document.createElement("a");
    delPos.innerHTML            = "Delete";
    delPos.onclick              = ondel;
    delPos.href = "javascript:void(0);";
    delPos.setAttribute("id", "Delete-"+divId.toString());
    divExp.setAttribute("id", "divExp-"+divId.toString());

    divExp.appendChild(delPos);
    this.userProfileDetailsProjRef && this.userProfileDetailsProjRef.appendChild(divExp);

  }
  addContrib(divId, stateId, onchange, ondel, contributions){
    var divExp                  = document.createElement("div");
    divExp.className            = "br-profile-details-career-elem";

    var headPos                 = document.createElement("h3");
    headPos.innerHTML           = "Contribution";
    divExp.appendChild(headPos);

    var labelField                = document.createElement("LABEL");
    labelField.innerHTML          = "Field";
    var inputField                = document.createElement("input");
    inputField.type               = "text";
    inputField.setAttribute("id", "Field-"+divId.toString());
    inputField.name               = "Field";
    inputField.value              = contributions[stateId].Field;
    inputField.onchange           = onchange;

    divExp.appendChild(labelField);
    divExp.appendChild(inputField);

    var labelSociety                = document.createElement("LABEL");
    labelSociety.innerHTML          = "Society";
    var inputSociety                = document.createElement("input");
    inputSociety.type               = "text";
    inputSociety.name               = "Society";
    inputSociety.setAttribute("id", "Society-"+divId.toString());
    inputSociety.value              = contributions[stateId].Society;
    inputSociety.onchange           = onchange;

    divExp.appendChild(labelSociety);
    divExp.appendChild(inputSociety);

    var labelDesc                 = document.createElement("LABEL");
    labelDesc.innerHTML           = "Description";
    var inputDesc                 = document.createElement("textarea");
    //inputDesc.type                = "textField";
    inputDesc.name                = "Description";
    inputDesc.style.height        = '15vh';
    inputDesc.style.width         = '70%';
    inputDesc.setAttribute("id", "Description-"+divId.toString());
    inputDesc.value               = contributions[stateId].Description;
    inputDesc.onchange            = onchange;
    divExp.appendChild(labelDesc);
    divExp.appendChild(inputDesc);

    var labelFromDate                 = document.createElement("LABEL");
    labelFromDate.innerHTML           = "From";
    var inputFromDate                = document.createElement("input");
    inputFromDate.type               = "date";
    inputFromDate.name               = "FromDate";
    inputFromDate.setAttribute("id", "FromDate-"+divId.toString());
    inputFromDate.value               = contributions[stateId].FromDate;
    inputFromDate.onchange            = onchange;
    divExp.appendChild(labelFromDate);
    divExp.appendChild(inputFromDate);

    var labelToDate                 = document.createElement("LABEL");
    labelToDate.innerHTML           = "To";
    var inputToDate                = document.createElement("input");
    inputToDate.type               = "date";
    inputToDate.name               = "ToDate";
    inputToDate.setAttribute("id", "ToDate-"+divId.toString());
    inputToDate.value              = contributions[stateId].ToDate;
    inputToDate.onchange            = onchange;
    divExp.appendChild(labelToDate);
    divExp.appendChild(inputToDate);

    var labelIsCurrentExp                = document.createElement("LABEL");
    labelIsCurrentExp.innerHTML          = "Current";
    var inputIsCurrentExp                = document.createElement("input");
    inputIsCurrentExp.type               = "checkbox";
    inputIsCurrentExp.name               = "Current";
    inputIsCurrentExp.checked              = contributions[stateId].Current
    inputIsCurrentExp.setAttribute("id", "Current-"+divId.toString());
    inputIsCurrentExp.onchange           = onchange;
    var divIsCurrentExp                  = document.createElement("div");
    divIsCurrentExp.className            = "br-profile-details-career-elem-label";
    divIsCurrentExp.appendChild(inputIsCurrentExp);
    divIsCurrentExp.appendChild(labelIsCurrentExp);
    divExp.appendChild(divIsCurrentExp);

    var delPos                  = document.createElement("a");
    delPos.innerHTML            = "Delete";
    delPos.onclick              = ondel;
    delPos.href = "javascript:void(0);";
    delPos.setAttribute("id", "Delete-"+divId.toString());
    divExp.setAttribute("id", "divExp-"+divId.toString());

    divExp.appendChild(delPos);
    this.userProfileDetailsContribRef && this.userProfileDetailsContribRef.appendChild(divExp);

  }
  addAch(divId, stateId, onchange, ondel, achievements){
    var divExp                  = document.createElement("div");
    divExp.className            = "br-profile-details-career-elem";

    var headPos                 = document.createElement("h3");
    headPos.innerHTML           = "Achievement";
    divExp.appendChild(headPos);

    var labelType                = document.createElement("LABEL");
    labelType.innerHTML          = "Type";
    var inputType                = document.createElement("input");
    inputType.type               = "text";
    inputType.setAttribute("id", "Type-"+divId.toString());
    inputType.name               = "Type";
    inputType.value              = achievements[stateId].Type;
    inputType.onchange           = onchange;

    divExp.appendChild(labelType);
    divExp.appendChild(inputType);

    var labelName                = document.createElement("LABEL");
    labelName.innerHTML          = "Name";
    var inputName                = document.createElement("input");
    inputName.type               = "text";
    inputName.name               = "Name";
    inputName.setAttribute("id", "Name-"+divId.toString());
    inputName.value              = achievements[stateId].Name;
    inputName.onchange           = onchange;

    divExp.appendChild(labelName);
    divExp.appendChild(inputName);

    var labelScore                = document.createElement("LABEL");
    labelScore.innerHTML          = "Score";
    var inputScore                = document.createElement("input");
    inputScore.type               = "text";
    inputScore.name               = "Score";
    inputScore.setAttribute("id", "Score-"+divId.toString());
    inputScore.value              = achievements[stateId].Score;
    inputScore.onchange           = onchange;

    divExp.appendChild(labelScore);
    divExp.appendChild(inputScore);

    var labelDesc                 = document.createElement("LABEL");
    labelDesc.innerHTML           = "Description";
    var inputDesc                 = document.createElement("textarea");
    //inputDesc.type                = "textField";
    inputDesc.name                = "Description";
    inputDesc.style.height        = '15vh';
    inputDesc.style.width         = '70%';
    inputDesc.setAttribute("id", "Description-"+divId.toString());
    inputDesc.value               = achievements[stateId].Description;
    inputDesc.onchange            = onchange;
    divExp.appendChild(labelDesc);
    divExp.appendChild(inputDesc);

    var labelFromDate                 = document.createElement("LABEL");
    labelFromDate.innerHTML           = "From";
    var inputFromDate                = document.createElement("input");
    inputFromDate.type               = "date";
    inputFromDate.name               = "FromDate";
    inputFromDate.setAttribute("id", "FromDate-"+divId.toString());
    inputFromDate.value               = achievements[stateId].FromDate;
    inputFromDate.onchange            = onchange;
    divExp.appendChild(labelFromDate);
    divExp.appendChild(inputFromDate);

    var labelToDate                 = document.createElement("LABEL");
    labelToDate.innerHTML           = "To";
    var inputToDate                = document.createElement("input");
    inputToDate.type               = "date";
    inputToDate.name               = "ToDate";
    inputToDate.setAttribute("id", "ToDate-"+divId.toString());
    inputToDate.value              = achievements[stateId].ToDate;
    inputToDate.onchange            = onchange;
    divExp.appendChild(labelToDate);
    divExp.appendChild(inputToDate);

    var labelIsCurrentExp                = document.createElement("LABEL");
    labelIsCurrentExp.innerHTML          = "Currently Working here";
    var inputIsCurrentExp                = document.createElement("input");
    inputIsCurrentExp.type               = "checkbox";
    inputIsCurrentExp.name               = "Current";
    inputIsCurrentExp.checked              = achievements[stateId].Current
    inputIsCurrentExp.setAttribute("id", "Current-"+divId.toString());
    inputIsCurrentExp.onchange           = onchange;
    var divIsCurrentExp                  = document.createElement("div");
    divIsCurrentExp.className            = "br-profile-details-career-elem-label";
    divIsCurrentExp.appendChild(inputIsCurrentExp);
    divIsCurrentExp.appendChild(labelIsCurrentExp);
    divExp.appendChild(divIsCurrentExp);

    var delPos                  = document.createElement("a");
    delPos.innerHTML            = "Delete";
    delPos.onclick              = ondel;
    delPos.href = "javascript:void(0);";
    delPos.setAttribute("id", "Delete-"+divId.toString());
    divExp.setAttribute("id", "divExp-"+divId.toString());

    divExp.appendChild(delPos);
    this.userProfileDetailsAchievementRef && this.userProfileDetailsAchievementRef.appendChild(divExp);

  }

  onClickDelExp(e){ //for experience deletion
    console.log(e);
    console.log(this.userProfileDetailsCareerRef.getElementsByClassName('br-profile-details-career-elem'));
    console.log(e.path[0].id);
    var newexperiences = [];
    const {experiences} = this.state;
    if (e.path[0].id.split('-').length > 1){
      var id = parseInt(e.path[0].id.split('-')[1]);//del elem id
      var len = this.userProfileDetailsCareerRef.getElementsByClassName('br-profile-details-career-elem').length;
      for (var i=0; i<len; i++){
        console.log(i, len, id);
        if ( this.userProfileDetailsCareerRef.getElementsByClassName('br-profile-details-career-elem') && this.userProfileDetailsCareerRef.getElementsByClassName('br-profile-details-career-elem')[i] && this.userProfileDetailsCareerRef.getElementsByClassName('br-profile-details-career-elem')[i].id == ('divExp-'+id.toString()) ){
          this.userProfileDetailsCareerRef.removeChild(this.userProfileDetailsCareerRef.getElementsByClassName('br-profile-details-career-elem')[i]);
        }

        if ( experiences[i].Id != id ){
          newexperiences = [ ...newexperiences, experiences[i]];
        }
      }
      newexperiences = [ ...newexperiences, {
        Id: '',
        Title: '',
        Organization: '',
        Description: '',
        Location: '',
        FromDate: '',
        ToDate: '',
        Current: ''
      }]
      this.setState( (state) => ({
          ...state,
          experiences: newexperiences
      }) );
    }
  }

  onClickDelEdu(e){ //for experience deletion
    console.log(e);
    console.log(this.userProfileDetailsEduRef.getElementsByClassName('br-profile-details-career-elem'));
    console.log(e.path[0].id);
    var neweducations = [];
    const {educations} = this.state;
    if (e.path[0].id.split('-').length > 1){
      var id = parseInt(e.path[0].id.split('-')[1]);//del elem id
      var len = this.userProfileDetailsEduRef.getElementsByClassName('br-profile-details-career-elem').length;
      for (var i=0; i<len; i++){
        console.log(i, len, id);
        if ( this.userProfileDetailsEduRef.getElementsByClassName('br-profile-details-career-elem') && this.userProfileDetailsEduRef.getElementsByClassName('br-profile-details-career-elem')[i] && this.userProfileDetailsEduRef.getElementsByClassName('br-profile-details-career-elem')[i].id == ('divExp-'+id.toString()) ){
          this.userProfileDetailsEduRef.removeChild(this.userProfileDetailsEduRef.getElementsByClassName('br-profile-details-career-elem')[i]);
        }

        if ( educations[i].Id != id ){
          neweducations = [ ...neweducations, educations[i]];
        }
      }
      neweducations = [ ...neweducations, {
        Id: '',
        School: '',
        Degree: '',
        Majors: '',
        Activities: '',
        Description: '',
        Grade: '',
        FromDate: '',
        ToDate: '',
        Current: ''
      }]
      this.setState( (state) => ({
          ...state,
          educations: neweducations
      }) );
    }
  }

  onClickDelProj(e){ //for experience deletion
    console.log(e);
    console.log(this.userProfileDetailsProjRef.getElementsByClassName('br-profile-details-career-elem'));
    console.log(e.path[0].id);
    var newprojects = [];
    const {projects} = this.state;
    if (e.path[0].id.split('-').length > 1){
      var id = parseInt(e.path[0].id.split('-')[1]);//del elem id
      var len = this.userProfileDetailsProjRef.getElementsByClassName('br-profile-details-career-elem').length;
      for (var i=0; i<len; i++){
        console.log(i, len, id);
        if ( this.userProfileDetailsProjRef.getElementsByClassName('br-profile-details-career-elem') && this.userProfileDetailsProjRef.getElementsByClassName('br-profile-details-career-elem')[i] && this.userProfileDetailsProjRef.getElementsByClassName('br-profile-details-career-elem')[i].id == ('divExp-'+id.toString()) ){
          this.userProfileDetailsProjRef.removeChild(this.userProfileDetailsProjRef.getElementsByClassName('br-profile-details-career-elem')[i]);
        }

        if ( projects[i].Id != id ){
          newprojects = [ ...newprojects, projects[i]];
        }
      }
      newprojects = [ ...newprojects, {
        Id: '',
        Title: '',
        URL: '',
        TeamSize: '',
        Team: '',
        Supervisors: '',
        Description: '',
        Grade: '',
        FromDate: '',
        ToDate: '',
        Current: ''
      }]
      this.setState( (state) => ({
          ...state,
          projects: newprojects
      }) );
    }
  }

  onClickDelContrib(e){ //for experience deletion
    console.log(e);
    console.log(this.userProfileDetailsContribRef.getElementsByClassName('br-profile-details-career-elem'));
    console.log(e.path[0].id);
    var newcontributions = [];
    const {contributions} = this.state;
    if (e.path[0].id.split('-').length > 1){
      var id = parseInt(e.path[0].id.split('-')[1]);//del elem id
      var len = this.userProfileDetailsContribRef.getElementsByClassName('br-profile-details-career-elem').length;
      for (var i=0; i<len; i++){
        console.log(i, len, id);
        if ( this.userProfileDetailsContribRef.getElementsByClassName('br-profile-details-career-elem') && this.userProfileDetailsContribRef.getElementsByClassName('br-profile-details-career-elem')[i] && this.userProfileDetailsContribRef.getElementsByClassName('br-profile-details-career-elem')[i].id == ('divExp-'+id.toString()) ){
          this.userProfileDetailsContribRef.removeChild(this.userProfileDetailsContribRef.getElementsByClassName('br-profile-details-career-elem')[i]);
        }

        if ( contributions[i].Id != id ){
          newcontributions = [ ...newcontributions, contributions[i]];
        }
      }
      newcontributions = [ ...newcontributions, {
        Id: '',
        Field: '',
        Society: '',
        Description: '',
        FromDate: '',
        ToDate: '',
        Current: ''
      }]
      this.setState( (state) => ({
          ...state,
          contributions: newcontributions
      }) );
    }
  }

  onClickDelAch(e){ //for experience deletion
    console.log(e);
    console.log(this.userProfileDetailsAchievementRef.getElementsByClassName('br-profile-details-career-elem'));
    console.log(e.path[0].id);
    var newachievements = [];
    const {achievements} = this.state;
    if (e.path[0].id.split('-').length > 1){
      var id = parseInt(e.path[0].id.split('-')[1]);//del elem id
      var len = this.userProfileDetailsAchievementRef.getElementsByClassName('br-profile-details-career-elem').length;
      for (var i=0; i<len; i++){
        console.log(i, len, id);
        if ( this.userProfileDetailsAchievementRef.getElementsByClassName('br-profile-details-career-elem') && this.userProfileDetailsAchievementRef.getElementsByClassName('br-profile-details-career-elem')[i] && this.userProfileDetailsAchievementRef.getElementsByClassName('br-profile-details-career-elem')[i].id == ('divExp-'+id.toString()) ){
          this.userProfileDetailsAchievementRef.removeChild(this.userProfileDetailsAchievementRef.getElementsByClassName('br-profile-details-career-elem')[i]);
        }

        if ( achievements[i].Id != id ){
          newachievements = [ ...newachievements, achievements[i]];
        }
      }
      newachievements = [ ...newachievements, {
        Id: '',
        Type: '',
        Name: '',
        Score: '',
        Description: '',
        FromDate: '',
        ToDate: ''
      }]
      this.setState( (state) => ({
          ...state,
          achievements: newachievements
      }) );
    }
  }

  onSave(e){ //push state to fetch
    console.log(this.state);
    const { uid, summary, experiences, educations, contributions, projects, achievements } = this.state;
    const {dispatch} = this.props;
    var exp = experiences.length > 1 ?  experiences.slice(0,experiences.length-1)  : []
    var edu = educations.length > 1 ?  educations.slice(0,educations.length-1)  : []
    var contrib = contributions.length > 1 ?  contributions.slice(0,contributions.length-1)  : []
    var proj = projects.length > 1 ?  projects.slice(0,projects.length-1)  : []
    var ach = achievements.length > 1 ?  achievements.slice(0,achievements.length-1)  : []
    console.log(experiences, exp);
    dispatch(userProfileActions.brSaveUserBasicDetails( uid, summary, exp, edu, contrib, proj, ach ));

  }
  onCancel(e){
    //this.viewProfile();
    const {dispatch} = this.props;
    dispatch(userProfileActions.brCancelUserBasicDetails(false))
  }
  handleChangeSumm(e){
    const { name, value } = e.target;
    this.setState( (state) => ({
    ...state,
    [name]: value
    }) );
  }
  handleChangeExp(e){
    const { name } = e.target;
    //const { target } = e;
    //const { value } = e.target.type == "checkbox" ? e.target.checked : e.target.value
    var value = ''
    if ( e.target.type == "checkbox" ){
      value = e.target.checked
    }
    else{
      value = e.target.value
    }
    console.log(name,value,e, e.target.type, e.target.checked);
    if (e.path[0].id.split('-').length > 1){
      var id = parseInt(e.path[0].id.split('-')[1])-1;
      this.state.experiences[id] = {
                                      ...this.state.experiences[id],
                                      [name] : value
                                   }
    }
  }
  handleChangeEdu(e){
    const { name } = e.target;
    //const { target } = e;
    //const { value } = e.target.type == "checkbox" ? e.target.checked : e.target.value
    var value = ''
    if ( e.target.type == "checkbox" ){
      value = e.target.checked
    }
    else{
      value = e.target.value
    }
    console.log(name,value,e, e.target.type, e.target.checked);
    if (e.path[0].id.split('-').length > 1){
      var id = parseInt(e.path[0].id.split('-')[1])-1;
      this.state.educations[id] = {
                                      ...this.state.educations[id],
                                      [name] : value
                                   }
    }
  }
  handleChangeProj(e){
    const { name } = e.target;
    //const { target } = e;
    //const { value } = e.target.type == "checkbox" ? e.target.checked : e.target.value
    var value = ''
    if ( e.target.type == "checkbox" ){
      value = e.target.checked
    }
    else{
      value = e.target.value
    }
    console.log(name,value,e, e.target.type, e.target.checked);
    if (e.path[0].id.split('-').length > 1){
      var id = parseInt(e.path[0].id.split('-')[1])-1;
      this.state.projects[id] = {
                                      ...this.state.projects[id],
                                      [name] : value
                                }
    }
  }
  handleChangeContrib(e){
    const { name } = e.target;
    //const { target } = e;
    //const { value } = e.target.type == "checkbox" ? e.target.checked : e.target.value
    var value = ''
    if ( e.target.type == "checkbox" ){
      value = e.target.checked
    }
    else{
      value = e.target.value
    }
    console.log(name,value,e, e.target.type, e.target.checked);
    if (e.path[0].id.split('-').length > 1){
      var id = parseInt(e.path[0].id.split('-')[1])-1;
      this.state.contributions[id] = {
                                      ...this.state.contributions[id],
                                      [name] : value
                                    }
    }
  }
  handleChangeAch(e){
    const { name } = e.target;
    //const { target } = e;
    //const { value } = e.target.type == "checkbox" ? e.target.checked : e.target.value
    var value = ''
    if ( e.target.type == "checkbox" ){
      value = e.target.checked
    }
    else{
      value = e.target.value
    }
    console.log(name,value,e, e.target.type, e.target.checked);
    if (e.path[0].id.split('-').length > 1){
      var id = parseInt(e.path[0].id.split('-')[1])-1;
      this.state.achievements[id] = {
                                      ...this.state.achievements[id],
                                      [name] : value
                                   }
    }
  }

  componentDidMount(){
    this.getUserBasicDetails();
  }

  componentWillUnmount(){
  }

  componentDidUpdate(){
    console.log(this.state);
    const {exp_edit_rendered, edu_edit_rendered, proj_edit_rendered, contrib_edit_rendered, ach_edit_rendered} = this.props;
    if(!exp_edit_rendered){
      this.renderExperiences();
    }

    if(!edu_edit_rendered){
      this.renderEducations();
    }

    if(!proj_edit_rendered){
      this.renderProjects();
    }

    if(!contrib_edit_rendered){
      this.renderContributions();
    }

    if(!ach_edit_rendered){
      this.renderAchievements();
    }

  }

  render() {
    const { loggedIn } = this.props;
    const { isProfile, isActivity, isFriends, summary, experiences, educations, contributions, projects, achievements } = this.state;
    const { summary_, experiences_, educations_, contributions_, projects_, achievements_, isEditBasicDetails } = this.props;
    console.log(experiences_);
    const experiencesList = (experiences_ && experiences_.length) ? experiences_.map((experience) =>
        <div key={experience.Id} >
          {experience.Title} <br/>
          {experience.Organization}<br/>
          {experience.Description}<br/>
          {experience.Location}<br/>
          {experience.FromDate}<br/>
          {experience.ToDate}<br/>
          {experience.Current}<br/>
        </div>

        )
        : (experiences_ ?
        <div >
          {experiences_.Title} <br/>
          {experiences_.Organization}<br/>
          {experiences_.Description}<br/>
          {experiences_.Location}<br/>
          {experiences_.FromDate}<br/>
          {experiences_.ToDate}<br/>
          {experiences_.Current}<br/>
        </div> :
        [])
    console.log(educations_,educationsList);
    educations_  && console.log(educations_.length);

    const educationsList = (educations_ && educations_.length) ? educations_.map((education) =>
        <div key={education.Id} >
          {education.School}<br/>
          {education.Degree}<br/>
          {education.Majors}<br/>
          {education.Activities}<br/>
          {education.Description}<br/>
          {education.Grade}<br/>
          {education.FromDate}<br/>
          {education.ToDate}<br/>
          {education.Current}<br/>
        </div>
        )
        : (educations_ ?
        <div >
          {educations_.School} <br/>
          {educations_.Degree}<br/>
          {educations_.Majors}<br/>
          {educations_.Activities}<br/>
          {educations_.Description}<br/>
          {educations_.Grade}<br/>
          {educations_.FromDate}<br/>
          {educations_.ToDate}<br/>
          {educations_.Current}<br/>
        </div> :
        [])

  const projectsList = (projects_ && projects_.length) ? projects_.map((project) =>
      <div key={project.Id} >
        {project.Title} <br/>
        {project.URL}<br/>
        {project.TeamSize}<br/>
        {project.Team}<br/>
        {project.Supervisors}<br/>
        {project.Description}<br/>
        {project.Grade}<br/>
        {project.FromDate}<br/>
        {project.ToDate}<br/>
        {project.Current}<br/>
      </div>

      )
      : (projects_ ?
      <div >
        {projects_.Title} <br/>
        {projects_.URL}<br/>
        {projects_.TeamSize}<br/>
        {projects_.Team}<br/>
        {projects_.Supervisors}<br/>
        {projects_.Description}<br/>
        {projects_.Grade}<br/>
        {projects_.FromDate}<br/>
        {projects_.ToDate}<br/>
        {projects_.Current}<br/>
      </div> :
      [])

    const contributionsList = (contributions_ && contributions_.length) ? contributions_.map((contribution) =>
        <div key={contribution.Id} >
          {contribution.Field} <br/>
          {contribution.Organization}<br/>
          {contribution.Description}<br/>
          {contribution.FromDate}<br/>
          {contribution.ToDate}<br/>
          {contribution.Current}<br/>
        </div>

        )
        : (contributions_ ?
        <div >
          {contributions_.Field} <br/>
          {contributions_.Organization}<br/>
          {contributions_.Description}<br/>
          {contributions_.FromDate}<br/>
          {contributions_.ToDate}<br/>
          {contributions_.Current}<br/>
        </div> :
        [])

  const achievementsList = (achievements_ && achievements_.length) ? achievements_.map((achievement) =>
      <div key={achievement.Id} >
        {achievement.Type} <br/>
        {achievement.Name} <br/>
        {achievement.Score}<br/>
        {achievement.Description}<br/>
        {achievement.FromDate}<br/>
        {achievement.ToDate}<br/>
        {achievement.Current}<br/>
      </div>

      )
      : (achievements_ ?
      <div >
        {achievements_.Type} <br/>
        {achievements_.Name} <br/>
        {achievements_.Score}<br/>
        {achievements_.Description}<br/>
        {achievements_.FromDate}<br/>
        {achievements_.ToDate}<br/>
        {achievements_.Current}<br/>
      </div> :
      [])

    return (
    loggedIn ?
      <div>
        <div className='user-profile-details-quadrant'>
          <div className='common-flex-top common-flex-column common-flex-left' style={{width: '100%', height: '4vh'}}>
            <div className=' br-profile-details-header ' style={{width: '100%', height: '100%'}}>
              <button onClick={this.viewProfile}>Profile</button>
              <button onClick={this.viewActivity}>Activity</button>
              <button onClick={this.viewFriends}>Friends</button>

            </div>
          </div>

          {isProfile && isEditBasicDetails &&
          <div className='common-flex-top common-flex-column common-flex-center' style={{width: '100%', height: '100%'}}>

            <div className='common-flex-top common-flex-column common-flex-right ' style={{width: '100%'}}>
              <div className='common-flex-top common-flex-row common-flex-right ' >
                <button onClick={this.onSave}>Save</button>
                <button onClick={this.onCancel}>Cancel</button>
              </div>
            </div>

            <div className='common-flex-top common-flex-row common-flex-center' style={{width: '100%', height: '40%'}}>
              <div className='br-profile-details-summary' style={{width: '100%'}}>
                <h1>Summary</h1>
                <textarea placeholder="add summary" style={{width: '90%', height: '25vh'}} name="summary" value={summary} onChange={this.handleChangeSumm}/>
              </div>
            </div>

            <div className='common-flex-top common-flex-column common-flex-center br-profile-details-career' style={{width: '100%'}}>
              <h1>Job Experiences</h1>
              <div ref={(div) => { this.userProfileDetailsCareerRef = div; }}  className=' common-flex-top common-flex-column common-flex-center ' style={{width: '100%'}}>
              </div>
              <a href='javascript:void(0);' onClick={this.addExperience}>Add Experience</a>
            </div>

            <div className='common-flex-top common-flex-column common-flex-center br-profile-details-career' style={{width: '100%'}}>
              <h1>Education</h1>
              <div ref={(div) => { this.userProfileDetailsEduRef = div; }}  className=' common-flex-top common-flex-column common-flex-center ' style={{width: '100%'}}>
              </div>
              <a href='javascript:void(0);' onClick={this.addEducation}>Add Education</a>
            </div>

            <div className='common-flex-top common-flex-column common-flex-center br-profile-details-career' style={{width: '100%'}}>
              <h1>Projects</h1>
              <div ref={(div) => { this.userProfileDetailsProjRef = div; }}  className=' common-flex-top common-flex-column common-flex-center ' style={{width: '100%'}}>
              </div>
              <a href='javascript:void(0);' onClick={this.addProject}>Add Project</a>
            </div>

            <div className='common-flex-top common-flex-column common-flex-center br-profile-details-career' style={{width: '100%'}}>
              <h1>Contributions</h1>
              <div ref={(div) => { this.userProfileDetailsContribRef = div; }}  className=' common-flex-top common-flex-column common-flex-center ' style={{width: '100%'}}>
              </div>
              <a href='javascript:void(0);' onClick={this.addContribution}>Add Contribution</a>
            </div>

            <div className='common-flex-top common-flex-column common-flex-center br-profile-details-career' style={{width: '100%'}}>
              <h1>Achievements</h1>
              <div ref={(div) => { this.userProfileDetailsAchievementRef = div; }}  className=' common-flex-top common-flex-column common-flex-center ' style={{width: '100%'}}>
              </div>
              <a href='javascript:void(0);' onClick={this.addAchievement}>Add Achievement</a>
            </div>

            <div className='common-flex-top common-flex-column common-flex-right ' style={{width: '100%'}}>
              <div className='common-flex-top common-flex-row common-flex-right ' >
                <button onClick={this.onSave}>Save</button>
                <button onClick={this.onCancel}>Cancel</button>
              </div>
            </div>

          </div>
          }

          {isProfile && !isEditBasicDetails &&
          <div className='common-flex-top common-flex-column common-flex-center' style={{width: '100%', height: '100%'}}>

            <div className='common-flex-top common-flex-column common-flex-right ' style={{width: '100%'}}>
              <div className='common-flex-top common-flex-column common-flex-right br-profile-details-edit' >

                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 8 8" onClick={this.editProfile}>
                  <path d="M5.5 0c-1.38 0-2.5 1.12-2.5 2.5 0 .32.08.62.19.91l-2.91 2.88c-.39.39-.39 1.05 0 1.44.2.2.46.28.72.28.26 0 .52-.09.72-.28l2.88-2.91c.28.11.58.19.91.19 1.38 0 2.5-1.12 2.5-2.5 0-.16 0-.32-.03-.47l-.97.97h-2v-2l.97-.97c-.15-.03-.31-.03-.47-.03zm-4.5 6.5c.28 0 .5.22.5.5s-.22.5-.5.5-.5-.22-.5-.5.22-.5.5-.5z"
                  />
                </svg>
              </div>
            </div>

            <div className='common-flex-top common-flex-column common-flex-center br-profile-details-career' style={{width: '100%'}}>
              <h4 style={{marginTop: '0', marginBottom: '0', fontWeight: '250', fontSize: '1.5vh'}}>Summary</h4>
              <div className=' common-flex-top common-flex-column common-flex-center ' style={{fontSize: '3.5vh'}}>
                {summary_}
              </div>
            </div>

            <div className='common-flex-top common-flex-column common-flex-center br-profile-details-career' style={{width: '100%'}}>
              <h3 style={{marginBottom: '0', fontWeight: '300', fontSize: '1.5vh'}}>Work History</h3>
              <div className=' common-flex-top common-flex-column common-flex-center ' style={{}}>
                {experiencesList}
              </div>
            </div>

            <div className='common-flex-top common-flex-column common-flex-center br-profile-details-career' style={{width: '100%'}}>
              <h3 style={{marginBottom: '0', fontWeight: '300', fontSize: '1.5vh'}}>Education</h3>
              <div className=' common-flex-top common-flex-column common-flex-center ' style={{}}>
                {educationsList}
              </div>
            </div>

            <div className='common-flex-top common-flex-column common-flex-center br-profile-details-career' style={{width: '100%'}}>
              <h3 style={{marginBottom: '0', fontWeight: '300', fontSize: '1.5vh'}}>Projects</h3>
              <div className=' common-flex-top common-flex-column common-flex-center ' style={{}}>
                {projectsList}
              </div>
            </div>

            <div className='common-flex-top common-flex-column common-flex-center br-profile-details-career' style={{width: '100%'}}>
              <h3 style={{marginBottom: '0', fontWeight: '300', fontSize: '1.5vh'}}>Contributions</h3>
              <div className=' common-flex-top common-flex-column common-flex-center ' style={{}}>
                {contributionsList}
              </div>
            </div>

            <div className='common-flex-top common-flex-column common-flex-center br-profile-details-career' style={{width: '100%'}}>
              <h3 style={{marginBottom: '0', fontWeight: '300', fontSize: '1.5vh'}}>Achievements</h3>
              <div className=' common-flex-top common-flex-column common-flex-center ' style={{}}>
                {achievementsList}
              </div>
            </div>

          </div>
          }

          {isActivity &&
          <div className='common-flex-top common-flex-column common-flex-center' style={{width: '100%', height: '100%'}}>

            <div className='common-flex-top common-flex-column common-flex-right ' style={{width: '100%'}}>
              <div className='common-flex-top common-flex-column common-flex-right ' >
                Activities are empty.
              </div>
            </div>

          </div>
          }

          {isFriends &&
          <div className='common-flex-top common-flex-column common-flex-center' style={{width: '100%', height: '100%'}}>

            <div className='common-flex-top common-flex-column common-flex-right ' style={{width: '100%'}}>
              <div className='common-flex-top common-flex-column common-flex-right ' >
                Friends are empty.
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
    const { summary_, experiences_, educations_, contributions_, projects_, achievements_, exp_edit_rendered, edu_edit_rendered, contrib_edit_rendered, proj_edit_rendered, ach_edit_rendered, isEditBasicDetails } = state.userProfileReducer;
    return {
        loggedIn,
        summary_, experiences_, educations_, contributions_, projects_, achievements_, exp_edit_rendered, edu_edit_rendered, contrib_edit_rendered, proj_edit_rendered, ach_edit_rendered, isEditBasicDetails
    };
}

const connectedForm = withRouter(connect(mapStateToProps)(UserProfileBasicDetails));
export { connectedForm as UserProfileBasicDetails };
