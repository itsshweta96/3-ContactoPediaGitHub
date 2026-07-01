import axios from "axios";

const getRandomUser = async () => {
  const url = new URL("https://randomuser.me/api/");
  //const response = await fetch(url); // can pass header as second argument to fetch if needed

  const response = await axios.get(url);
  return response.data; // axios response it into response.data
  //if (!response.ok) {
  //throw new Error(`HTTP error! status: ${response.status}`);
  //}

  //const data = await response.json();
  //console.log(data);
  //return data; // with axios, the data is in response.data do not need convert to json
};

export default getRandomUser;
