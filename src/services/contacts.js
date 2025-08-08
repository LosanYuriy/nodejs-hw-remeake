import { Contact } from '../db/model/model.js';

export const getAllContacts = async () => {
  const contacts = await Contact.find();
  return contacts;
};

export const getContactById = async (contactsID) => {
  const contact = await Contact.findById(contactsID);
  return contact;
};
