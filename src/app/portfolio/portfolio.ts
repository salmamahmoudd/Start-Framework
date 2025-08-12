import { Component } from '@angular/core';
import { flush } from '@angular/core/testing';

@Component({
  selector: 'app-portfolio',
  imports: [],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css'
})
export class Portfolio {
portfolioSrc:string[]= [
  './poert1.png',
  './port2.png',
  './port3.png',
  './poert1.png',
  './port2.png',
  './port3.png',
]

flag: boolean = true;
modelImg: string = '';

hideModal(element:EventTarget | null, img:HTMLImageElement): void {
if(element == img) return;
this.flag = true;
}
}