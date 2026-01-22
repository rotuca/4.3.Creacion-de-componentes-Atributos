import {Component, Input, ViewEncapsulation, HostBinding} from '@angular/core';
 
@Component({
  selector: 'button[boton], a[boton]',
  template: '<ng-content></ng-content>',
  styleUrl: './boton.scss',
  encapsulation: ViewEncapsulation.None
})
export class Boton   {
  @Input() funcion:'normal' | 'alternativa' | 'peligrosa'='normal';
 
  @HostBinding('class')
  get clazz(): Record<string, boolean> {
    return {
      'boton': true,
 
      'boton--funcion-normal': this.funcion === 'normal',
      'boton--funcion-alternativa': this.funcion === 'alternativa',
      'boton--funcion-peligrosa': this.funcion === 'peligrosa',
 
    };
  }
 
}