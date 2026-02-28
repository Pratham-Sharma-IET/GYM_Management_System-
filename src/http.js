async function addData(usedata) {
  const reposnse = await fetch("http://10.107.220.247:8080/Users/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(usedata),
  });

  if (!reposnse.ok) {
    console.log("API nhi chali");
    return;
  }
}

export default addData;

async function getData() {
  const response = await fetch("http://10.107.220.247:8080/Users/getUsers");
  if (!response.ok) {
    console.log("API nhi chali");
    return;
  }
  const data = await response.json();
  // console.log(data);
  return data;
}

export { getData };

async function removeData(email) {
  const response = await fetch(
    `http://10.107.220.247:8080/Users/removeUser/${email}`,
    {
      method: "DELETE",
    },
  );
  if (!response.ok) {
    console.log("API nhi chali");
    return;
  }
}

export { removeData };

async function Login({ email, password }) {
  const response = await fetch("http://10.107.220.247:8080/Users/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) {
    // console.log("API nhi chali");
    return;
  }
  console.log("logged in");
  return true;
}

export { Login };
