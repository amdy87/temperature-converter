import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'temperature-converter';
  outputTemp: number = 32;

  convert(input: string){
    let inputTemp = parseFloat(input);
    if(Number.isNaN(inputTemp)){
      inputTemp = 0;
    }
    this.outputTemp = (inputTemp * 9/5) + 32;
  }
}
