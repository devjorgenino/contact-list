import { Injectable } from '@angular/core';

import { Contact } from '../models/contact';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  contacts: Contact[]; // Declaración del arreglo donde se guardarán todos los contactos

  contactos: any;
  birthday: any;
  hoy = new Date().toString;

  constructor() {
    this.contacts = [];

    console.log(this.contacts.filter(n => n[0].fechanac === this.hoy))

  }

  // Función que me obtiene todos los contactos almacenados en el Localstorage
  getContacts() {
    if (localStorage.getItem('contacts') === null) {
      return this.contacts;
    } else {
      this.contacts = JSON.parse(localStorage.getItem('contacts'));
      this.contactos = this.contacts.length;
      return this.contacts;
    }
  }


  // Función para agregar un contacto y guardarlo en el Localstorage
  addContact(contact: Contact) {
    this.contacts.push(contact);
    let contacts: Contact[] = [];
    if (localStorage.getItem('contacts') === null) {
      contacts.push(contact);
      localStorage.setItem('contacts', JSON.stringify(contacts));
      this.contactos = 0;
    } else {
      contacts = JSON.parse(localStorage.getItem('contacts'));
      contacts.push(contact);
      localStorage.setItem('contacts', JSON.stringify(contacts));
      this.contactos += 1;
    }
  }


  // Función para eliminar un contacto y guardarlo en el Localstorage
  deleteContact(contact: Contact) {
    for (let i = 0; i < this.contacts.length; i++) {
      if (contact == this.contacts[i]) {
        this.contacts.splice(i, 1);
        localStorage.setItem('contacts', JSON.stringify(this.contacts));
      }
    }
  }

  // Función que me obtiene un contacto almacenado en el Localstorage
  getContact(id: number) {
    if (localStorage.getItem('contacts') === null) {
      return this.contacts[id];
    } else {
      this.contacts = JSON.parse(localStorage.getItem('contacts'));
      return this.contacts[id];
    }

  }

  // Función para actualizar un contacto y guardarlo en el Localstorage
  updateContact(contact: Contact) {
    let contacts = JSON.parse(localStorage.getItem('contacts'));
    for(let i = 0; i < contacts.length; i++) {
      if(contacts[i].identificacion === contact.identificacion) {
        contacts[i] = contact;
      }
    }
    localStorage.setItem('contacts', JSON.stringify(contacts));
  }
}
