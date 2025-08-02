import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Contiene funcionalidades como *ngIf, *ngFor, etc.
import { ProductComponent } from './products/components/product.component';

@Component({
  selector: 'app-root',
  standalone: true,  // ndica que es un componente independiente, sin necesidad de un módulo (AppModule).
  imports: [CommonModule,ProductComponent], // Agregar CommonModule para usar *ngIf
  templateUrl: './app.component.html',// Especifica la plantilla HTML del componente.
  styleUrls: ['./app.component.css']// Especifica los estilos CSS
})
export class AppComponent {
  title: string = 'Hola Angular 19';
  enabled: boolean = false; 

  courses: string[] = ['Angular','Java','SpringBoot']

  setEnabled(): void {
    this.enabled = !this.enabled;
    console.log('Hemos hecho click en setEnabled', this.enabled);
  }

  


}


