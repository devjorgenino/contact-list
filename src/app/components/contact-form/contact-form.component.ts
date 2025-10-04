import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.css']
})
export class ContactFormComponent implements OnInit {

  contact: any = {};

  constructor(public contactService: ContactService, public router: Router, public activatedRoute: ActivatedRoute) {
    this.activatedRoute.params.subscribe(params => {
      this.contact = this.contactService.getContact(params['id']);
    });
  }

  ngOnInit(): void {

  }

  addContact(newId: HTMLInputElement, newName: HTMLInputElement, newTelefono: HTMLInputElement, newDireccion: HTMLInputElement, newFechanac: HTMLInputElement) {
    if (newId.value !== '' && newName.value !== '' && newTelefono.value !== '' && newDireccion.value !== '' && newFechanac.value !== '') {
      this.contactService.addContact({
        identificacion: newId.value,
        nombre: newName.value,
        telefono: newTelefono.value,
        direccion: newDireccion.value,
        fechanac: newFechanac.value
      });
      newId.value = '';
      newName.value = '';
      newTelefono.value = '';
      newDireccion.value = '';
      newFechanac.value = '';
      setTimeout(() => {
          this.router.navigate(['/contact-list']);
      }, 600);
      return false;
    } else {
      alert('Algunos campos vacíos');
      newId.focus();
    }
  }





}
