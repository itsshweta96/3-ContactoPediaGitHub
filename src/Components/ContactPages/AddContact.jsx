import { useState } from "react";

function AddContact(props) {
  const [messages, setMessages] = useState({
    errorMessage: "",
    successMessage: "",
  });
  function handleAddContactForm(formData) {
    //function handleAddContactForm(e) {
    //e.preventDefault(); //action will automatically submit the form and refresh the page. This will prevent that default behavior.
    // const formData = new FormData(e.target);
    const contactData = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
    };

    try {
      console.log(contactData);
      const response = props.HandleAddContact(contactData);
      if (response.status === "success") {
        setMessages({
          errorMessage: undefined,
          successMessage: response.msg,
        });
      } else {
        setMessages({
          errorMessage: response.msg,
          successMessage: undefined,
        });
      }

      // props.HandleAddContact(contactData);
    } catch (error) {
      console.error("Error adding contact", error);
      setMessages({
        errorMessage: "Error encountered",
        successMessage: undefined,
      });
    }
  }
  return (
    <div className="border-12 col-12 text-white p-2">
      <form action={handleAddContactForm}>
        <div className="row p-2">
          <div className="col-12 text-white-50 text-center h5 ">
            Add a New Contact
          </div>
          <div className="col-12 col-md-4 p-1 ">
            <input
              placeholder="Name"
              name="name"
              className="form-control form-control-sm"
            ></input>
          </div>
          <div className="col-12 col-md-4 p-1 ">
            <input
              placeholder="Email"
              name="email"
              className="form-control form-control-sm"
            ></input>
          </div>
          <div className="col-12 col-md-4 p-1 ">
            <input
              placeholder="Phone"
              name="phone"
              className="form-control form-control-sm"
            ></input>
          </div>
          {messages.successMessage && (
            <div className="col-12 text-center text-success ">
              {messages.successMessage}
            </div>
          )}
          {messages.errorMessage && (
            <div className="col-12 text-center text-danger ">
              {messages.errorMessage}
            </div>
          )}
          <div className="col-12">
            <button
              // type="submit"
              className="btn btn-primary btn-sm form-control"
            >
              Create
            </button>
          </div>
          {/*<div className="col-6">
            <button className="btn btn-danger btn-sm form-control">
              Cancel
            </button>
          </div> */}
        </div>
      </form>
    </div>
  );
}

export default AddContact;
