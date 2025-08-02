import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../product';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ViewChild } from '@angular/core';
import { NgForm }    from '@angular/forms';

@Component({
  selector: 'product-form',
  imports: [FormsModule,CommonModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {

  @ViewChild('productForm') productForm!: NgForm;

  @Input() product: Product= {
    id:0,
    name: '',
    description:'',
    price:0
  }

  @Output() newProductEvent = new EventEmitter(); 

  onSubmit():void{
    this.newProductEvent.emit(this.product);//se emite el producto 
    this.productForm.resetForm();
  }


  clean(): void{
    this.product=new Product();
    this.productForm.resetForm();

  }

}
