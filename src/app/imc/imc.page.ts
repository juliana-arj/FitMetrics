import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-imc',
  templateUrl: './imc.page.html',
  styleUrls: ['./imc.page.scss'],
  standalone: false,

})
export class ImcPage implements OnInit {

  idade: number | undefined;
  sexo: string | undefined;
  altura: number | undefined;
  peso: number | undefined;
  resultado: number | undefined;
  magreza: string = '';
  normal: string = '';
  sobrepeso: string = '';
  obesidade: string = '';

  constructor() { }

  calcular() {
    if (this.altura && this.peso) {
      const alturaMetros = this.altura / 100;
      this.resultado = this.peso / (alturaMetros * alturaMetros);

      this.magreza = '';
      this.normal = '';
      this.sobrepeso = '';
      this.obesidade = '';

      if (this.resultado < 16.9) {
        this.magreza = 'linha-verde';
      } else if (this.resultado <= 24.9) {
        this.normal = 'linha-verde';
      } else if (this.resultado <= 29.2) {
        this.sobrepeso = 'linha-verde';
      } else {
        this.obesidade = 'linha-verde';
      }
    } else {
      alert('Por favor, preencha altura e peso antes de calcular!');
    }
  }
  resetar() {
    this.resultado = undefined;
    this.altura = undefined;
    this.peso = undefined;
    this.idade = undefined;
    this.sexo = undefined;
  }
  ngOnInit() {
  }

}
