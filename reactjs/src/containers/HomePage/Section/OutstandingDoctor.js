import React, { Component } from "react";
import { connect } from "react-redux";
import Slider from "react-slick";
import * as actions from '../../../store/actions';
import {LANGUAGES} from "../../../utils";
import { FormattedMessage } from "react-intl";
import {Buffer} from 'buffer';
import { handleLoginApi } from "../../../services/userService";
import { withRouter } from "react-router-dom/cjs/react-router-dom.min";


class OutstangdingDoctor extends Component {


  constructor(props) {
    super(props)
    this.state = {
      arrDoctors: [],
    }
  }

  componentDidUpdate(prevProps,prevState,snapshot) {
    if (prevProps.topDoctorsRedux !== this.props.topDoctorsRedux) {
      this.setState ({
        arrDoctors: this.props.topDoctorsRedux || []


      })

    }
    
  }

  componentDidMount() {
  this.props.loadTopDoctors();

}
handleViewDetailDoctor = (doctor) => {
  console.log("VanPhuDuc view", doctor)
  this.props.history.push(`/detail-doctor/${doctor.id}`)

}
  render() {
    let arrDoctors = this.state.arrDoctors ;


    console.log('render doctors: ', arrDoctors);

    let {language} = this.props;
    // arrDoctors = arrDoctors.concat(arrDoctors).concat(arrDoctors)
    return (
      <div className="section-share section-outstanding-doctor">
        <div className="section-container">
          <div className="section-header">
            <span className="title-section">
              <FormattedMessage id = "homepage.out-stading-doctor"/>
            </span>
            <button className="btn-section">
              <FormattedMessage  id = "homepage.more-information"/>
            </button>
          </div>

          <div className="section-body">
            <Slider {...this.props.settings}>
              
              {arrDoctors && arrDoctors.length > 0 
              && arrDoctors.map((item,index) => {
                let imageBase64 = '';

                if (item.image) {

                  const  imageBase64 = Buffer.from(item.image, 'binary').toString('base64');

                }

                

                let nameVi = `${item.positionData.valueVi}, ${item.firstName} ${item.lastName}`; 
                let nameEn = `${item.positionData.valueEn}, ${item.firstName} ${item.lastName}`;





                return (
                  <div className="section-customise" key = {index}>
                <div className = "outer-bg" onClick={() =>{     
                    this.handleViewDetailDoctor(item)}}>
                  <div className="bg-image section-outstanding" 
                  style={{backgroundImage: `url(data:image/jpeg;base64,${imageBase64})`}}
                  
                  />
                </div>
                <div className="position text-center">
                  <div> { language === LANGUAGES.VI ? nameVi : nameEn } </div>
                  <div> Cơ xương khớp</div>
                </div>
              </div>

                )
                  
                
              })}
              
             
             
            </Slider>
          </div>
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    isLoggedIn: state.user.isLoggedIn,
    topDoctorsRedux:state.admin.topDoctors,
    language: state.app.language
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    loadTopDoctors:  () => dispatch(actions.fetchTopDoctor())
  };
};

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(OutstangdingDoctor));
