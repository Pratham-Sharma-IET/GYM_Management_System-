import addData from "../http";
import "./Form.css";
export default function Form() {
  function handleSubmit(formData) {
    const name = formData.get("name");
    const email = formData.get("email");
    const contact = formData.get("number");
    const amount = formData.get("amount");
    const password = formData.get("password");
    const admin = formData.get("admin") === "on";

    const infoOfUser = {
      name,
      email,
      contact,
      amount,
      password,
      admin,
    };

    async function postData() {
      try {
        const response = await addData(infoOfUser);
      } catch (err) {
        console.log("API error:", err);
      }
    }
    postData();
    console.log(infoOfUser);
  }

  return (
    <>
      <h2>Registration Form</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(new FormData(e.target));
        }}
      >
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" required />
        <label htmlFor="email">Email</label>
        <input type="text" id="email" name="email" required />
        <label htmlFor="password">Password</label>
        <input type="text" id="password" name="password" required />
        <label htmlFor="number">Phone No</label>
        <input type="number" id="number" name="number" required />
        <label htmlFor="amount">Amount Paid</label>
        <input type="number" id="amount" name="amount" min="10" required />
        <label htmlFor="admin">Admin</label>
        <input type="checkbox" id="admin" name="admin" />
        
        <button type="submit">Submit</button>
      </form>
    </>
  );
}
