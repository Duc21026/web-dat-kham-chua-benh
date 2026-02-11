import React, { Component } from "react";
import { connect } from "react-redux";
import "@fortawesome/fontawesome-free/css/all.min.css";
// import { FormattedMessage } from "react-intl";

import Slider from "react-slick";

import specialtyImg from "../../../assets/specialty/co-xuong-khop.png";
// import {LANGUAGES} from "../../utils";

// import { changLanguageApp } from "../../store/actions/appActions";

class HandBook extends Component {
  //   changLanguage = (language) => {
  //     this.props.changLanguageAppReducx(language)

  //   }

  render() {
    // let language = this.props.lang;

    

    return (
      <div className="section-share section-HandBook ">
        <div className="section-container">
          <div className="section-header">
            <span className = "title-section"> Cẩm nang</span>
            <button className = "btn-section">Xem thêm</button>
          </div>

          <div className="section-body">
            <Slider {...this.props.settings}>
              <div className="section-customise">
                <div className="bg-image section-HandBook" /> 
                <div> Cơ xương khớp 1</div>
              </div>
              <div className="section-customise">
                <div className="bg-image section-HandBook" /> 
                <div> Cơ xương khớp 1</div>
              </div>
              <div className="section-customise">
                <div className="bg-image section-HandBook" /> 
                <div> Cơ xương khớp 1</div>
              </div>
              <div className="section-customise">
                <div className="bg-image section-HandBook" /> 
                <div> Cơ xương khớp 1</div>
              </div>
              <div className="section-customise">
                <div className="bg-image section-HandBook" /> 
                <div> Cơ xương khớp 1</div>
              </div>
              <div className="section-customise">
                <div className="bg-image section-HandBook" />
                <div> Cơ xương khớp 1</div>
              </div>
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
    lang: state.app.language,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    // changLanguageAppReducx: (language) => dispatch(changLanguageApp(language))
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(HandBook);
