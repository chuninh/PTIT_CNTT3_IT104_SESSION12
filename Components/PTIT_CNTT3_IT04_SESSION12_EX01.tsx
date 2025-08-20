function PTIT_CNTT3_IT04_SESSION12_EX01() {
    const courses = ["HTML", "CSS", "JavaScript", "ReactJS"];
  
    return (
      <div>
        <h2>Danh sách khóa học</h2>
        <ol>
          {courses.map((course, index) => (
            <li key={index}>{course}</li>
          ))}
        </ol>
      </div>
    );
  }
  
  export default PTIT_CNTT3_IT04_SESSION12_EX01;
  