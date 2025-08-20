
function PTIT_CNTT3_IT04_SESSION12_EX03() {
    
    const user = {
      name: "chu van ninh",
      gender: "Nam",
      dob: "06/03/2024",
      email: "nva@gmail.com",
      address: "ha noi",
    };
  
    return (
      <div>
        <h2>Thông tin cá nhân</h2>
        <ul>
          <li>
            Họ và tên: <strong>{user.name}</strong>
          </li>
          <li>
            Giới tính: <strong>{user.gender}</strong>
          </li>
          <li>
            Ngày sinh: <strong>{user.dob}</strong>
          </li>
          <li>
            Email: <strong>{user.email}</strong>
          </li>
          <li>
            Địa chỉ: <strong>{user.address}</strong>
          </li>
        </ul>
      </div>
    );
  }
  
  export default PTIT_CNTT3_IT04_SESSION12_EX03;
  