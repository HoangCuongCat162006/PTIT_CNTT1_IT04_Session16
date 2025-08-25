import { Component } from "react";

export default class LoginStatus extends Component {
  state = {
    isLoggedIn: false,
  };
  toggleLogin=()=>{
    this.setState({isLoggedIn : !this.state.isLoggedIn});
  }
  render() {
    return<div>
        {this.state.isLoggedIn ? (
            <>
            <h3 > Vui lòng đăng nhập để tiếp tục</h3>
            <button
              onClick={this.toggleLogin}
            >
              Đăng nhập
            </button>
          </>
          
        ):(
          <>
            <h3> Xin chào, User</h3>
            <button
              onClick={this.toggleLogin}
            >
              Đăng xuất
            </button>
          </>
        )}
      </div>
  }
}
