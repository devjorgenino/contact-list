import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { Contact } from 'src/app/models/contact';
import { ContactService } from '../../services/contact.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {

  contact: any = {};

  constructor(public contactService: ContactService, public router: Router, public activatedRoute: ActivatedRoute) {
    this.activatedRoute.params.subscribe(params => {
      this.contact = this.contactService.getContact(params['id']);
    });
  }

  ngOnInit(): void {
  }

  updateContact(newId: HTMLInputElement, newName2: HTMLInputElement, newTelefono2: HTMLInputElement, newDireccion2: HTMLInputElement, newFechanac2: HTMLInputElement) {
    if (newName2.value !== '' && newTelefono2.value !== '' && newDireccion2.value !== '' && newFechanac2.value !== '') {
      this.contactService.updateContact({
        identificacion: newId.value,
        nombre: newName2.value,
        telefono: newTelefono2.value,
        direccion: newDireccion2.value,
        fechanac: newFechanac2.value
      });
      setTimeout(() => {
          this.router.navigate(['/contact-list']);
      }, 600);
      return false;
    } else {
      alert('Algunos campos vacíos');
    }
  }
}
