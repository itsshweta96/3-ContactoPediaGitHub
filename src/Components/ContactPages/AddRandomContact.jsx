import getRandomUser from "../../utility/Api";

function AddRandomContact(props) {
  const getRandomContact = async () => {
    const response = await getRandomUser();
    if (response && response.results && response.results.length > 0) {
      const user = response.results[0];
      const formattedUser = {
        name: `${user.name.first} ${user.name.last}`,
        email: user.email,
        phone: user.phone,
      };
      //console.log("Random User:", formattedUser);
      props.HandleAddRandomContact(formattedUser);
    }
    //console.log(response);
  };
  return (
    <button className="btn btn-success form-control" onClick={getRandomContact}>
      Add Random Contact
    </button>
  );
}

export default AddRandomContact;
