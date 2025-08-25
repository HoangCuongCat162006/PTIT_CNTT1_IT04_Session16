import { Component } from "react";

type State = {
  isDarkMode: boolean;
};

export default class ThemeSwitcher extends Component<object, State> {
  state: State = {
    isDarkMode: false,
  };

  toggleTheme = () => {
    this.setState({ isDarkMode: !this.state.isDarkMode });
  };

  render() {
    const { isDarkMode } = this.state;

    const themeStyle = {
      backgroundColor: isDarkMode ? "#222" : "white",
      color: isDarkMode ? "white" : "black",
      minHeight: "50vh",
      display: "flex",
      flexDirection: "column" as const,
      justifyContent: "center",
      alignItems: "center",
      transition: "all 0.3s ease",
    };

    return (
      <div style={themeStyle}>
        <button onClick={this.toggleTheme}>Chuyển theme</button>
        <h2>
          {isDarkMode ? " Chế độ Tối đang bật" : " Chế độ Sáng đang bật"}
        </h2>
      </div>
    );
  }
}
