import { Component, Input, OnInit } from '@angular/core';

import { ContactService } from '../../services/contact.service';
import { Contact } from '../../models/contact';

@Component({
  selector: 'app-contact-list',
  templateUrl: './contact-list.component.html',
  styleUrls: ['./contact-list.component.css']
})
export class ContactListComponent implements OnInit {

  @Input() contact: Contact;

  contacts: Contact[];

  constructor(public contactService: ContactService) { }

  ngOnInit(): void {
    this.contacts = this.contactService.getContacts();
  }

  deleteContact(contact: Contact) {
    if (confirm('Estás seguro de querer eliminarlo?')) {
      this.contactService.deleteContact(contact);
    }
  }
}
