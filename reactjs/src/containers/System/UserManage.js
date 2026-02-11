import React, { Component } from 'react';
import { connect } from 'react-redux';
import './UserManage.scss';
import { getAllUsers, createNewuserService,deleteUserService ,editUserService} from '../../services/userService';
import ModalUser from './ModalUser';
import ModalEditUser  from './ModalEditUser';
import {emitter} from '../../utils/emitter'

class UserManage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      arrUsers: [],
      isOpenModalUser: false,
      isOpenModalEditUser: false,
      userEdit: {}
    };
  }

  async componentDidMount() {
    await this.getAllUsersfromReacty();
  }

  /** life cycle
   * run compoment
   * run construct -> init state
   * Did mount == born
   * Render == trung sinh re-render 
   */

  createNewuser =  async(data) => {
    try {
      let response = await createNewuserService(data);
      if (response && response.errCode !==0) {
        alert(response.errMessage)
      } else {
        await this.getAllUsersfromReacty();
        this.setState ({
          isOpenModalUser:false
        })
        emitter.emit('EVENT_CLEAR_MODAL_DATA', {'id' : 'your id'})
      }
      
    } catch(e) {
      console.log(e)
    }

  }

  handleEditUser = (user) => {
    console.log('check edit user', user);
    this.setState ({
      isOpenModalEditUser:true,
      userEdit:user

    })

  }


  doEdituser = async(user) => {

    try {
      let res = await editUserService(user);
      if (res && res.errCode === 0) {
        this.setState( {
          isOpenModalEditUser:false
        })
        await this.getAllUsersfromReacty()
      } else {
        alert(res.errCode)
      }

    } catch(e) {
      console.log(e)
    }
    console.log('click save user ', user);
  }

  getAllUsersfromReacty = async() => {
    try {
      let response = await getAllUsers('ALL');

      if (response && response.errCode === 0) {
        this.setState({
          arrUsers: response.users,
        });
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    }

  }

  handleAddNewUser = () => {
    this.setState( {
      isOpenModalUser:true,
    })


  }

  toggleUSerModal = () => {
    this.setState ( {
      isOpenModalUser:!this.state.isOpenModalUser,



    })
  }

  toggleUSerEditModal = () => {

    this.setState ( {
      isOpenModalEditUser:!this.state.isOpenModalEditUser,



    })

  }

  handleDeleteUser = async(user) => {
    try {
      let res = await deleteUserService(user.id); 
      if (res && res.errCode === 0) {
        await this.getAllUsersfromReacty()

      } else {
        alert(res.errMessage)
      }

    } catch(e) {
      console.log(e);
    }
  } 


  
  render() {
    console.log('check render', this.state);

    const { arrUsers } = this.state;

    return (
      <div className="users-container">
        <ModalUser
          isOpen = {this.state.isOpenModalUser}
          toggleFromParrent = {this.toggleUSerModal}
          createNewuser = {this.createNewuser}

        />
        {
        this.state.isOpenModalEditUser &&
        <ModalEditUser

          isOpen = {this.state.isOpenModalEditUser}
          toggleFromParrent={this.toggleUSerEditModal} // ✅ đúng, tên prop phải khớp với child
          currentUser = {this.state.userEdit}
          editUser =  {this.doEdituser}
        
        />
        }

        <div className="title text-center">Manage users with Phu Duc</div>
        <div className='mx-1'>
          <button 
          className='btn btn-primary px-3'

          onClick={() => this.handleAddNewUser()}


          ><i className="fas fa-plus"></i> add new user</button>

        </div>
        <div className="users-table mt-3 mx-1">
          <table id="customers">
              <tr>
                <th>Email</th>
                <th>First name</th>
                <th>Last name</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
        
            
              {arrUsers && arrUsers.length > 0
                ? arrUsers.map((item, index) => (
                    <tr key={index}>
                      <td>{item.email}</td>
                      <td>{item.firstName}</td>
                      <td>{item.lastName}</td>
                      <td>{item.address}</td>
                      <td>
                        <button className="btn-edit">
                          <i className="fas fa-pencil-alt"  onClick={() => this.handleEditUser(item)}></i>
                        </button>
                        <button className="btn-delete" onClick={() => this.handleDeleteUser(item)}>
                          <i className="fas fa-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))
                : null}
          </table>
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {};
};

const mapDispatchToProps = (dispatch) => {
  return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(UserManage);
