import { Component, computed, signal } from '@angular/core';
import { QUIZ, Option } from '../../data/quiz.data';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.css'
})
export class QuizComponent {
  readonly quiz = QUIZ;
  readonly total = QUIZ.questions.length;

  private answers = signal<Option['alias'][]>([]);
  readonly index = signal(0);
  readonly finished = computed(() => this.index() >= this.total);
  readonly current = computed(() => this.quiz.questions[this.index()]);

  readonly result = computed(() => {
    if (!this.finished()) return '';
    const list = this.answers();
    const countA = list.filter(a => a === 'A').length;
    const countB = list.length - countA;
    return countA > countB ? QUIZ.results.A : QUIZ.results.B;
  });

  choose(option: Option) {
    this.answers.update(list => [...list, option.alias]);
    this.index.update(i => i + 1);
  }

  restart() {
    this.answers.set([]);
    this.index.set(0);
  }
}
