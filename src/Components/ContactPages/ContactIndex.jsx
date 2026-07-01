import { useState } from "react";
import FavoriteContacts from "./FavoriteContacts";
import GeneralContacts from "./GeneralContacts";
import AddContact from "./AddContact";
import AddRandomContact from "./AddRandomContact";
function ContactIndex() {
  const [contactList, setContactList] = useState([
    {
      id: 1,
      name: "Ben Parker",
      phone: "666-666-7770",
      email: "ben@dotnetmastery.com",
      isFavorite: false,
    },
    {
      id: 2,
      name: "Kathy Patrick",
      phone: "111-222-0000",
      email: "kathy@dotnetmastery.com",
      isFavorite: true,
    },
    {
      id: 3,
      name: "Paul Show",
      phone: "999-222-1111",
      email: "paul@dotnetmastery.com",
      isFavorite: true,
    },
  ]);

  const [selectedContact, setSelectedContact] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);

  function HandleUpdateClick(contact) {
    console.log(contact);
    setSelectedContact(contact);
    setIsUpdating(true);
  }

  function HandleToggleFavorite(contact) {
    //console.log(contact);
    setContactList((prevState) => {
      return prevState.map((obj) => {
        if (obj.id === contact.id) {
          return { ...obj, isFavorite: !obj.isFavorite };
        }
        return obj;
      });
    });
  }

  function handleUpdateContact(contact) {
    //console.log(contact);
    setContactList((prevState) => {
      return prevState.map((obj) => {
        if (obj.id === contact.id) {
          return {
            ...obj,
            name: contact.name,
            email: contact.email,
            phone: contact.phone,
            // isFavorite: !obj.isFavorite
          };
        }
        return obj;
      });
    });
    setSelectedContact(null);
    setIsUpdating(false);
    return {
      status: "success",
      msg: "Contact was updated successfully!",
    };
  }

  function HandleAddContact(newContact) {
    //Validation
    const duplicateRecords = contactList.filter((c) => {
      if (c.name === newContact.name && c.phone === newContact.phone) {
        return true;
      }
    });

    if (duplicateRecords.length > 0) {
      return {
        status: "error",
        msg: "Duplicate Record!",
      };
    }

    const newFinalContact = {
      ...newContact,
      id:
        contactList.length > 0 ? contactList[contactList.length - 1].id + 1 : 1,
      isFavorite: false,
    };
    setContactList((prevState) => {
      return prevState.concat([newFinalContact]);
    });
    // return prevState.map((obj) => {
    // if (obj.id === contact.id) {
    // return { ...obj, isFavorite: !obj.isFavorite };
    // }
    //  return obj;
    //});

    return {
      status: "success",
      msg: "Contact was added successfully!",
    };
  }

  function HandleAddRandomContact(newContact) {
    const newFinalContact = {
      ...newContact,
      id:
        contactList.length > 0 ? contactList[contactList.length - 1].id + 1 : 1,
      isFavorite: false,
    };
    setContactList((prevState) => {
      return prevState.concat([newFinalContact]);
    });

    return {
      status: "success",
      msg: "Contact was added successfully!",
    };
  }
  function HandleDeleteContact(contactId) {
    console.log(contactId);
    setContactList((prevState) => {
      return prevState.filter((obj) => {
        if (obj.id !== contactId) {
          return true;
        } else {
          return false;
        }
      });
    });
  }

  function HandleRemoveAllContacts() {
    setContactList([]);
  }

  function HandleCancelUpdateContact() {
    setSelectedContact(null);
    setIsUpdating(false);
  }

  return (
    <div className="container" style={{ minHeight: "85vh" }}>
      <div className="row">
        <div className="row py-2">
          <div className="col-6">
            <AddRandomContact HandleAddRandomContact={HandleAddRandomContact} />
          </div>
          <div className="col-6">
            <button
              className="btn btn-danger form-control"
              onClick={HandleRemoveAllContacts}
            >
              Remove All
            </button>
          </div>
        </div>
        <div className="py-2">
          <div className="col-12">
            <AddContact
              HandleAddContact={HandleAddContact}
              isUpdating={isUpdating}
              selectedContact={selectedContact}
              cancelUpdateContact={HandleCancelUpdateContact}
              handleUpdateContact={handleUpdateContact}
            />
          </div>
        </div>
        <div className="py-2">
          <div className="col-12">
            <FavoriteContacts
              favoriteClick={HandleToggleFavorite}
              deleteClick={HandleDeleteContact}
              updateClick={HandleUpdateClick}
              contacts={contactList.filter((c) => c.isFavorite == true)}
            />
          </div>
        </div>
        <div className="py-2">
          <div className="col-12">
            <GeneralContacts
              favoriteClick={HandleToggleFavorite}
              deleteClick={HandleDeleteContact}
              updateClick={HandleUpdateClick}
              contacts={contactList.filter((c) => c.isFavorite == false)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactIndex;
