import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentList } from './Pages';
import { Footer, Header } from './Components';


@Component({
  imports: [RouterOutlet,Header,Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {  
  protected readonly title = signal('MyAngularApp');
}
