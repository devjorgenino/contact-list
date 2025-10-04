import { Component, Input, OnInit } from '@angular/core';

import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {


  @Input() contacts: number = 0;
  @Input() birthday: number = 0;

  constructor(public contactService: ContactService) {

  }

  ngOnInit(): void {
    this.contacts += this.contactService.contactos;
    this.birthday += this.contactService.birthday;
  }



}
