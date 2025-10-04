import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-gcd',
  templateUrl: './gcd.page.html',
  styleUrls: ['./gcd.page.scss'],
    standalone: false,

})
export class GcdPage implements OnInit {

  sexo: string | undefined;
  idade: number | undefined;
  peso: number | undefined;
  atividadeFisica: number | undefined;
  gastoBasal: number | undefined;
  fatorAtividade: number | undefined;
  resultado: number | undefined;


  constructor() { }

  calcular() {
    if (this.peso && this.sexo && this.idade && this.atividadeFisica) {
      if (this.sexo == "mulher") {
        if (this.idade >= 0 && this.idade <= 3) {
          this.gastoBasal = (58.317 * this.peso) - 31.1;
          alert("funcionou");
        } else if (this.idade >= 4 && this.idade <= 10) {
          this.gastoBasal = (20.315 * this.peso) + 485.9;
        } else if (this.idade >= 11 && this.idade <= 18) {
          this.gastoBasal = (13.384 * this.peso) + 692.6;
        } else if (this.idade >= 19 && this.idade <= 30) {
          this.gastoBasal = (14.818 * this.peso) + 486.6;
        } else if (this.idade >= 31 && this.idade <= 60) {
          this.gastoBasal = (8.126 * this.peso) + 845.6;
        } else if (this.idade > 60) {
          this.gastoBasal = (9.082 * this.peso) + 658.5;
        } else {
          alert('Idade Inválida! Tente novamente.');
        }
      } else {
        if (this.idade >= 0 && this.idade <= 3) {
          this.gastoBasal = (59.512 * this.peso) - 30.4;
          alert("funcionou");
        } else if (this.idade >= 4 && this.idade <= 10) {
          this.gastoBasal = (22.706 * this.peso) + 504.3;
        } else if (this.idade >= 11 && this.idade <= 18) {
          this.gastoBasal = (17.686 * this.peso) + 658.2;
        } else if (this.idade >= 19 && this.idade <= 30) {
          this.gastoBasal = (15.057 * this.peso) + 692.2;
        } else if (this.idade >= 31 && this.idade <= 60) {
          this.gastoBasal = (11.472 * this.peso) + 873.1;
        } else if (this.idade > 60) {
          this.gastoBasal = (11.711 * this.peso) + 587.7;
        } else {
          alert('Idade Inválida! Tente novamente.');
        }
      }
      this.resultado = Math.round(this.gastoBasal! * this.atividadeFisica);
    }
    else {
      alert('Por favor, certifique-se de preencher todos os campos antes de calcular!');
    }
  }
  resetar() {
    this.resultado = undefined;
    this.peso = undefined;
    this.sexo = undefined;
    this.idade = undefined;
    this.atividadeFisica = undefined;
    this.fatorAtividade = undefined;
  }

  ngOnInit() {
  }

}
