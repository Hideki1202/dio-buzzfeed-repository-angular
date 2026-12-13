import { Component } from '@angular/core';
import { QuizComponent } from './components/quiz/quiz.component';
import { QUIZ } from './data/quiz.data';

@Component({
  selector: 'app-root',
  imports: [QuizComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly title = QUIZ.title;
}
