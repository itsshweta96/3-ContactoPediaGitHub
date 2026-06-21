import { useState } from "react";
import FavoriteContacts from "./FavoriteContacts";
import GeneralContacts from "./GeneralContacts";
import AddContact from "./AddContact";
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
      id: contactList[contactList.length - 1].id + 1,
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
  return (
    <div className="container" style={{ minHeight: "85vh" }}>
      <div className="row">
        <div className="row py-2">
          <div className="col-6">ADD CONTACT</div>
          <div className="col-6">REMOVE CONTACT</div>
        </div>
        <div className="py-2">
          <div className="col-12">
            <AddContact HandleAddContact={HandleAddContact}></AddContact>{" "}
          </div>
        </div>
        <div className="py-2">
          <div className="col-12">
            <FavoriteContacts
              favoriteClick={HandleToggleFavorite}
              deleteClick={HandleDeleteContact}
              contacts={contactList.filter((c) => c.isFavorite == true)}
            />
          </div>
        </div>
        <div className="py-2">
          <div className="col-12">
            <GeneralContacts
              favoriteClick={HandleToggleFavorite}
              deleteClick={HandleDeleteContact}
              contacts={contactList.filter((c) => c.isFavorite == false)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactIndex;
