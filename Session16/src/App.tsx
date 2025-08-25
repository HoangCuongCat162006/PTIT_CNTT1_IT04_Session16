import "./App.css";
import ThemeSwitcher from "./Component/ThemeSwitcher";
import LoginStatus from "./Component/LoginStatus";
import SubjectList from "./Component/SubjectList";
import UserInformation from "./Component/userInformation";
import Ex3 from "./Component/Ex3";
import ClickCounter from "./Component/ClickCounter"
import Ex8 from "./Component/Ex8";


function App() {
  return (
    <>
      <SubjectList></SubjectList>
      <LoginStatus></LoginStatus>
       <Ex3></Ex3>
      <ClickCounter></ClickCounter>
      <UserInformation></UserInformation>
      <ThemeSwitcher></ThemeSwitcher>
      <Ex8></Ex8>
    </>
  );
}

export default App;
