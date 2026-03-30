import { Component, NgModule, signal } from '@angular/core';
import { Cabecalho } from './componente/cabecalho/cabecalho';
import { FormsModule } from '@angular/forms';

@NgModule({
  imports: [
    Cabecalho,
    FormsModule
  ]
})
export class AppModule { }
@Component({
  selector: 'app-root',
  imports: [Cabecalho],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('crud');
}
