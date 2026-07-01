import { useState, useEffect } from "react";

function AddContact(props) {
  const [messages, setMessages] = useState({
    errorMessage: "",
    successMessage: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    // phone: "", -- Default Value
  });

  useEffect(() => {
    if (props.isUpdating && props.selectedContact) {
      setFormData({
        name: props.selectedContact.name,
        email: props.selectedContact.email,
        phone: props.selectedContact.phone,
      });
    } else {
      setFormData({
        name: "",
        email: "",
        phone: "",
      });
    }
  }, [props.isUpdating, props.selectedContact]);

  function handleFormInputChange(e) {
    const { name, value } = e.target;
    //console.log(name, value);
    setFormData({
      ...formData,
      [name]: value,
    });
  }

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
      let response = undefined; // await props.HandleAddContact(contactData);
      if (props.isUpdating && props.selectedContact) {
        //updating
        response = props.handleUpdateContact({
          id: props.selectedContact.id,
          isFavorite: props.selectedContact.isFavorite,
          ...contactData,
        });
      } else {
        //Creating
        response = props.HandleAddContact(contactData);
      }

      if (response.status === "success") {
        setMessages({
          errorMessage: undefined,
          successMessage: response.msg,
        });

        if (!props.isUpdating) {
          setFormData({
            name: "",
            email: "",
            phone: "",
          });
        }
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
            {props.isUpdating ? "Update Contact" : "Add a New Contact"}
          </div>
          <div className="col-12 col-md-4 p-1 ">
            <input
              placeholder="Name"
              name="name"
              value={formData.name}
              onChange={handleFormInputChange}
              className="form-control form-control-sm"
            ></input>
          </div>
          <div className="col-12 col-md-4 p-1 ">
            <input
              placeholder="Email"
              name="email"
              value={formData.email}
              onChange={handleFormInputChange}
              className="form-control form-control-sm"
            ></input>
          </div>
          <div className="col-12 col-md-4 p-1 ">
            <input
              placeholder="Phone"
              name="phone"
              value={formData.phone}
              onChange={handleFormInputChange}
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
          <div className={`${props.isUpdating ? "col-6" : "col-12"}`}>
            <button
              // type="submit"
              className="btn btn-primary btn-sm form-control"
            >
              {props.isUpdating ? "Update" : "Create Contact"}
            </button>
          </div>
          {props.isUpdating && (
            <div className="col-6">
              <button
                className="btn btn-danger btn-sm form-control"
                onClick={() => props.cancelUpdateContact()}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}

export default AddContact;
