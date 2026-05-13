import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('nodejs18');
  clickCount = signal(0);

  incrementClick() {
    this.clickCount.set(this.clickCount() + 1);
  }
}
