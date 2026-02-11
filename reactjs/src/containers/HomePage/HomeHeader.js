import React, { Component } from "react";
import { connect } from "react-redux";
import "./HomeHeader.scss";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { FormattedMessage } from "react-intl";
import { LANGUAGES } from "../../utils";

import { changLanguageApp } from "../../store/actions/appActions";

class HomeHeader extends Component {
  changLanguage = (language) => {
    this.props.changLanguageAppReducx(language);
  };

  render() {
    let language = this.props.lang;
    console.log("check userinfo: ", this.props.userInfo);

    return (
      <React.Fragment>
        <div className="home-header-container">
          <div className="home-header-content">
            <div className="left-content ">
              <button className="trinhdon-congtac">
                <span className="duong-ke"></span>
                <span className="duong-ke"></span>
                <span className="duong-ke"></span>
              </button>
              <div className="header-logo"></div>
            </div>

            <div className="center-content">
              <div className="child-content">
                <div>
                  {" "}
                  <b>
                    <FormattedMessage id="homeheader.speciality" />
                  </b>
                </div>
                <div className="subs-title">
                  <FormattedMessage id="homeheader.searchdoctor" />
                </div>
              </div>

              <div className="child-content">
                <div>
                  {" "}
                  <b>
                    <FormattedMessage id="homeheader.heath-facility" />
                  </b>
                </div>
                <div className="subs-title">
                  {" "}
                  <FormattedMessage id="homeheader.select-hospital-clinic" />
                </div>
              </div>

              <div className="child-content">
                <div>
                  {" "}
                  <b>
                    {" "}
                    <FormattedMessage id="homeheader.doctor" />
                  </b>
                </div>
                <div className="subs-title">
                  {" "}
                  <FormattedMessage id="homeheader.Choose-a-good-doctor" />
                </div>
              </div>

              <div className="child-content">
                <div>
                  {" "}
                  <b>
                    {" "}
                    <FormattedMessage id="homeheader.Examination-package" />
                  </b>
                </div>
                <div className="subs-title">
                  {" "}
                  <FormattedMessage id="homeheader.General-health-check-up" />
                </div>
              </div>
            </div>

            <div className="right-content">
              <div className="support">
                {" "}
                <FormattedMessage id="homeheader.Support" />
              </div>
              <div
                className={
                  language === LANGUAGES.VI
                    ? "language-vi active"
                    : "language-vi"
                }
              >
                <div
                  className="flagVn"
                  onClick={() => this.changLanguage(LANGUAGES.VI)}
                ></div>
                <span onClick={() => this.changLanguage(LANGUAGES.VI)}>VN</span>
              </div>
              <div
                className={
                  language === LANGUAGES.EN
                    ? "language-en active"
                    : "language-en"
                }
              >
                <div
                  className="flagEn "
                  onClick={() => this.changLanguage(LANGUAGES.EN)}
                ></div>
                <span onClick={() => this.changLanguage(LANGUAGES.EN)}>EN</span>
              </div>
            </div>
          </div>
        </div>
        {this.props.isShowBanner === true && (
          <div className="home-header-banner">
            <div className="content-up">
              <div className="title1">
                {" "}
                <FormattedMessage id="banner.title1" />
              </div>
              <div className="title2">
                {" "}
                <FormattedMessage id="banner.title2" />
              </div>
              <div className="search">
                <div className="logo-loop">
                  {" "}
                  <i className="fa-solid fa-magnifying-glass"></i>
                </div>

                <input type="text" placeholder="tìm chuyên khoa khám bệnh" />
              </div>
            </div>

            <div className="content-down">
              <div className="option">
                <div className="option-child">
                  <div className="icon-child">
                    <i
                      className="fa-solid fa-hospital fa-2xl"
                      style={{ color: "#74C0FC" }}
                    ></i>
                  </div>
                  <div className="text-child">
                    {" "}
                    <FormattedMessage id="banner.child1" />
                  </div>
                </div>

                <div className="option-child">
                  <div className="icon-child">
                    <i
                      className="fa-solid fa-mobile fa-2xl"
                      style={{ color: "#74C0FC" }}
                    ></i>
                  </div>
                  <div className="text-child">
                    {" "}
                    <FormattedMessage id="banner.child2" />
                  </div>
                </div>
                <div className="option-child">
                  <div className="icon-child">
                    <i
                      className="fa-solid fa-child-reaching fa-2xl"
                      style={{ color: "#74C0FC" }}
                    ></i>
                  </div>
                  <div className="text-child">
                    {" "}
                    <FormattedMessage id="banner.child3" />
                  </div>
                </div>

                <div className="option-child">
                  <div className="icon-child">
                    <i
                      className="fa-solid fa-dna fa-2xl"
                      style={{ color: "#74C0FC" }}
                    ></i>
                  </div>
                  <div className="text-child">
                    {" "}
                    <FormattedMessage id="banner.child4" />
                  </div>
                </div>

                <div className="option-child">
                  <div className="icon-child">
                    <i
                      className="fa-solid fa-brain fa-2xl"
                      style={{ color: "#74C0FC" }}
                    ></i>
                  </div>
                  <div className="text-child">
                    {" "}
                    <FormattedMessage id="banner.child5" />
                  </div>
                </div>

                <div className="option-child">
                  <div className="icon-child">
                    <i
                      className="fa-solid fa-tooth fa-2xl"
                      style={{ color: "#74C0FC" }}
                    ></i>
                  </div>
                  <div className="text-child">
                    {" "}
                    <FormattedMessage id="banner.child6" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </React.Fragment>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    isLoggedIn: state.user.isLoggedIn,
    userInfo: state.user.userInfo,
    lang: state.app.language,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    changLanguageAppReducx: (language) => dispatch(changLanguageApp(language)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(HomeHeader);
