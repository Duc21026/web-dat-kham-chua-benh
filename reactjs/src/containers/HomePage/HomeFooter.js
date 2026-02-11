import React, { Component } from "react";
import { connect } from "react-redux";
import "@fortawesome/fontawesome-free/css/all.min.css";
// import { FormattedMessage } from "react-intl";


// import {LANGUAGES} from "../../utils";

// import { changLanguageApp } from "../../store/actions/appActions";

class HomeFooter extends Component {
  //   changLanguage = (language) => {
  //     this.props.changLanguageAppReducx(language)

  //   }

  render() {
    // let language = this.props.lang;

    

    return (
      <div className="HomeFooter">
        <p>&copy; 2025 Van Phu Duc.  More information, please visit my youte channel. 
            < a target = "_blank"  href="https://youtu.be/JJXAj8rq-ms?si=VnY-kSnPeo8F4LwN">&#8594; Click here  &#8592;</a>
            </p>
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

export default connect(mapStateToProps, mapDispatchToProps)(HomeFooter);
