import React, { Component } from "react";

export default class ClickCounter extends Component {
  state = {
    count: 0,
  };

  handleClick = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div
      >
        <h3>Số lần click: {this.state.count}</h3>
        <button
          onClick={this.handleClick}
          style={{
            marginTop: "10px",
            padding: "8px 15px",
            borderRadius: "5px",
            border: "none",
            color: "white",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Click me
        </button>
      </div>
    );
  }
}
