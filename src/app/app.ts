import { Component, signal } from '@angular/core';
import { Ip } from './service/ip';


@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})



export class App {

  constructor(private ip: Ip) {
    this.getIP();
  }

  title = 'Angular !';
  auteur = "Nael, dev. junior SIO";
  adresseIP = "Recherche de l'ip....";
  temps= new Date().toLocaleString()
  
  getIP() {
    this.ip.getIPAddress().subscribe((res: any) => {
      this.adresseIP = res.ip
    })
  }
}
