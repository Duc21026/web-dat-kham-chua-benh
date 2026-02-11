import React, { Component, Fragment } from 'react';
import { connect } from "react-redux";
import HomeHeader from '../../HomePage/HomeHeader'
import './DetailDoctor.scss'
import { getDetailInforDoctor ,} from '../../../services/userService';
class DetailDoctor extends Component {
    constructor(props) {
        super(props);
        this.state = {
        detailDoctor: {}
        };
    }
    async componentDidMount() {
        if (this.props.match && this.props.match.params && this.props.match.params.id) {
            let id = this.props.match.params.id;
            let res = await getDetailInforDoctor(id);
            console.log("VanPhuDuc it channel", res);
            this.setState({
                detailDoctor: res.data
            })


        }
    }

    componentDidUpdate(prevProps,prevState,snapshot) {

    }

    render() {
        let {detailDoctor} = this.state;
        return (
            <Fragment>
            <HomeHeader  isShowBanner = {false}/>

            <div className='doctor-detail-contanier'>
                <div className='intro-doctor'>
                    <div className='content-left' 
                    style={{
                        backgroundImage: `url(${detailDoctor.image ? detailDoctor.image : ''})`
                      }}
                      >

                    </div>

                    <div className='content-right'>
                        <div className='up'>
                            Pho Giao Su le van a

                        </div>

                        <div className='down'>
                            {detailDoctor.Markdown && detailDoctor.Markdown.description
                            && <span>
                                {detailDoctor.Markdown.description}
                                </span>}

                        </div>

                    </div>

                </div>

                <div className='schedule-doctor'>

                </div >

                <div className='detail-infor-doctor'>

                </div>

                <div className='comment-doctor'>

                </div>

            </div>


            </Fragment>
        );
    }
}

const mapStateToProps = state => {
    return {
    };
};

const mapDispatchToProps = dispatch => {
    return {
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(DetailDoctor);
