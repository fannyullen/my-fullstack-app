import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../../../features/main/header/header.component';

@Component({
  selector: 'app-app-layout',
  imports: [RouterOutlet, Header],
  templateUrl: './app-layout.component.html',
  styleUrl: './app-layout.css',
})
export class AppLayout {

}
