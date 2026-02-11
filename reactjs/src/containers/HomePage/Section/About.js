import React, { Component } from "react";
import { connect } from "react-redux";
import "@fortawesome/fontawesome-free/css/all.min.css";
// import { FormattedMessage } from "react-intl";

import specialtyImg from "../../../assets/specialty/co-xuong-khop.png";
// import {LANGUAGES} from "../../utils";

// import { changLanguageApp } from "../../store/actions/appActions";

class About extends Component {
  //   changLanguage = (language) => {
  //     this.props.changLanguageAppReducx(language)

  //   }

  render() {
    // let language = this.props.lang;

    return (
      <div className="section-share section-about ">
        <div className="section-about-header">
          Truyen thong noi ve Van Phu Duc
          <div className="section-about-content">
            <div className="content-left">
              <iframe
                width="100%"
                height="400"
                src="https://www.youtube.com/embed/JJXAj8rq-ms?list=RDJJXAj8rq-ms"
                title="Mashup Chiều Nay Không Có Mưa Bay, Dấu Mưa - Những Bản Ballad Triệu View | Ballad Buồn Tâm Trạng"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>

            <div className="content-right">
              <p>
                Tình yêu không phải là tìm được người hoàn hảo, mà là học cách
                nhìn thấy sự hoàn hảo trong một người không hoàn hảo
              </p>
            </div>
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

export default connect(mapStateToProps, mapDispatchToProps)(About);
