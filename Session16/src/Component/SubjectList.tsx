import { Component } from "react";

export default class SubjectList extends Component {
  subjects: string[] = ["Toán", "Văn", "Anh", "Hóa", "Sinh"];

  render() {
    return (
      <div >
        <h2> Danh sách môn học</h2>
        <div style={{flexDirection:"column" , display:"flex" , gap:"10px"}} >
          {this.subjects.map((subject, index) => (
            <button style={{}} key={index}>{subject}</button>
          ))}
        </div>
      </div>
    );
  }
}
