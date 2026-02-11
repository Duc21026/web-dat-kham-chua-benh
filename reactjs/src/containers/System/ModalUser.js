import { first } from "lodash";
import React, { Component } from "react";
import { connect } from "react-redux";
import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from "reactstrap";
import {emitter} from "../../utils/emitter"


class ModalUser extends Component {
  constructor(props) {
    super(props);
    this.state = {
      email:'',
      password:'',
      firstName:'',
      lastName:'',
      address:'',
    };
    this.listenToEmitter()
  }

  listenToEmitter = () => {
  emitter.on('EVENT_CLEAR_MODAL_DATA', () => {
    this.setState({
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      address: ''
    });
  });
};


  
  componentDidMount = () => {
    console.log('mouting')
  }

  toggle = () => {
    this.props.toggleFromParrent();
  };

  



  handleOnChangeInput = (event,id) => {
    /** bad code
     * email: ''
     * password : ''
     * 
     * 
     * this.state.email === this.state['email']
     */

    let copyState = {...this.state};
    copyState[id] = event.target.value;
    this.setState ({
      ...copyState
    });
  }

  checkValideInput = () => {
    let isValid = true;
    let arrInput = ['email','password','firstName','lastName','address']
    for (let i = 0; i < arrInput.length;i++) {
      if (!this.state[arrInput[i]]) {
        isValid = false;
        alert('Missing parameter: '+ arrInput[i]);
        break;

      }
    }
    return isValid;

  }

  handleAddNewUser = (data) => {
    let isValid = this.checkValideInput();
    console.log('data modal', this.state)
    if (isValid === true) {
      this.props.createNewuser(this.state);

    }
      

  }

  render() {
    return (
      <>
        {/* <Button color="primary" onClick={this.toggle}>
                    Open Modal
                </Button> */}

        <Modal
          isOpen={this.props.isOpen}
          toggle={this.toggle}
          className="modal-user-container"
          size="md"
        //   centered
        >
          <ModalHeader toggle={this.toggle}>Create a new user</ModalHeader>

          <ModalBody>
            <div className="modal-user-body">
              <div className="input-container">
                <label>Email</label>
                <input 
                type="text"  
                onChange={(event)=> {this.handleOnChangeInput(event, "email")}}
                value={this.state.email}
                />
              </div>
              <div className="input-container">
                <label>Password</label>
                <input 
                type="password" 
                onChange={(event)=> {this.handleOnChangeInput(event, "password")}}
                value = {this.state.password}
                />
              </div>
              <div className="input-container">
                <label>First Name</label>
                <input 
                type="text" 
                onChange={(event)=> {this.handleOnChangeInput(event, "firstName")}}
                value = {this.state.firstName}

                />
              </div>
              <div className="input-container">
                <label>Last Name</label>
                <input 
                type="text" 
                onChange={(event)=> {this.handleOnChangeInput(event, "lastName")}} 
                value = {this.state.lastName}

                />
              </div>
              <div className="input-container max-width-input ">
                <label>Address</label>
                <input 
                type="text" 
                onChange={(event)=> {this.handleOnChangeInput(event, "address")}} 
                value = {this.state.address}

                />
              </div>
            </div>
          </ModalBody>

          <ModalFooter>
            <Button 
            color="primary"  
            className= "px-3" 
            onClick={() => {this.handleAddNewUser()}}>
              Add new
            </Button>
            <Button color="secondary"  className= "px-3" onClick={this.toggle}>
              Close
            </Button>
          </ModalFooter>
        </Modal>
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {};
};

const mapDispatchToProps = (dispatch) => {
  return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(ModalUser);
