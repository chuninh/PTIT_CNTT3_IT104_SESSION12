
function formatName(user: { firstName: string; lastName: string }): string {
  return `${user.firstName} ${user.lastName}`;
}
const FormatName = () => {
  const user = {
    firstName: "Chu Văn",
    lastName: "Ninh",
  };

  return (
    <div>
      <h3>Họ và tên: {formatName(user)}</h3>
    </div>
  );
};

export default FormatName;
