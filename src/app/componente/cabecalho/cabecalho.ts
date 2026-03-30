import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cabecalho',
  standalone: true,
  imports: [FormsModule], // 👈 ESSENCIAL
  templateUrl: './cabecalho.html',
  styleUrls: ['./cabecalho.css']
})
export class Cabecalho {

  form = {
    nome: '',
    telefone: '',
    descricao: '',
    latitude: '',
    longitude: '',
    categoria: ''
  };

  locais: any[] = [];

  criar() {
    if (!this.form.nome || !this.form.latitude || !this.form.longitude || !this.form.categoria) {
      alert('Preencha os campos obrigatórios!');
      return;
    }

    this.locais.push({ ...this.form });

    localStorage.setItem('locais', JSON.stringify(this.locais));

    alert('Local criado com sucesso!');

    this.cancelar();
  }

  cancelar() {
    this.form = {
      nome: '',
      telefone: '',
      descricao: '',
      latitude: '',
      longitude: '',
      categoria: ''
    };
  }
}