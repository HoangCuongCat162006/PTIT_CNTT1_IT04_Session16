import React, { Component } from "react";

type State = {
  name: string;
  email: string;
  age: string;
  error: string;
  submitted: boolean;
};

export default class UserInformation extends Component {
  state: State = {
    name: "",
    email: "",
    age: "",
    error: "",
    submitted: false,
  };
  handeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ [e.target.name]: e.target.value } as unknown as State);
  };
  hanDelete = () => {
    this.setState({
      name: "",
      email: "",
      age: "",
    })
  }

  handeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, age } = this.state;

    if (!name || !email || !age) {
      this.setState({ error: "Không được bỏ trống", submitted: false });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.setState({ error: "Email không hợp lệ ", submitted: false });
      return;
    }
    if (Number(age) < 18) {
      this.setState({
        error: "Tuổi phải lớn hơn hoặc bằng 18 ", submitted: false
      })
      return;

    }
    this.setState({ error: "", submitted: true });
  };


  render() {
    return <div>
      <h2>Nhập thông tin người dùng</h2>
      <form onSubmit={this.handeSubmit}>
        <input type="name" name="name" placeholder="Họ tên"
          value={this.state.name}
          onChange={this.handeChange} />
        <br />
        <input type="email" name="email" placeholder="Email"
          value={this.state.email}
          onChange={this.handeChange} />
        <br />
        <input type="age" name="age" placeholder="Tuổi"
          value={this.state.age}
          onChange={this.handeChange} />
      </form>
      <div>
        <button type="submit" onClick={this.handeSubmit}>Gửi</button>
        <button onClick={this.hanDelete} >Xóa tất cả</button>
      </div>

      {this.state.error && <p style={{ color: "red" }}>{this.state.error}</p>}
      {this.state.submitted && <div>
        <h4>Thông tin đã nhập :</h4>
        <p>Tên: {this.state.name}</p>
        <p>Email: {this.state.email}</p>
        <p>Tuổi:{this.state.age}</p>
      </div>}

    </div>;
  }
}
