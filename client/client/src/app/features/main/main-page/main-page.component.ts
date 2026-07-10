import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { FeedComponent } from '../../feed/feed/feed.component';
import { RouterModule } from '@angular/router';
import { Header } from '../header/header.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    NavbarComponent,
    FeedComponent,
    Header,
    RouterModule
  ],
  templateUrl: './main-page.component.html'
})
export class MainLayoutComponent {}
