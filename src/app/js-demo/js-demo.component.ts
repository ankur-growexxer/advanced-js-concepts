import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-js-demo',
  templateUrl: './js-demo.component.html',
  styleUrls: ['./js-demo.component.css']
})
export class JsDemoComponent implements OnInit {

  output: string = '';

  ngOnInit(): void {
  }

  // Lexical Scope
  lexicalScopeExample() {
    const outer = () => {
      let outerVar = 'outer';

      const inner = () => {
        this.output += 'Lexical Scope: ' + outerVar + '\n';
      };

      inner();
    };

    outer();
  }

  // Closure
  closureExample() {
    function createCounter() {
      let count = 0;
      return {
        increment: () => ++count,
        getCount: () => count
      };
    }

    const counter = createCounter();
    this.output += 'Closure Increment: ' + counter.increment() + '\n';
    this.output += 'Closure Count: ' + counter.getCount() + '\n';
  }

  // Event Loop
  eventLoopExample() {
    this.output += 'Start\n';

    setTimeout(() => {
      this.output += 'Macrotask (setTimeout)\n';
    }, 0);

    Promise.resolve().then(() => {
      this.output += 'Microtask (Promise)\n';
    });

    this.output += 'End\n';
  }

  // Async / Await
  async asyncExample() {
    const p1 = Promise.resolve(1);
    const p2 = new Promise(res => setTimeout(() => res(2), 100));

    const results = await Promise.all([p1, p2]);
    this.output += 'Promise.all Results: ' + results + '\n';

    try {
      await Promise.reject('Error occurred');
    } catch (err) {
      this.output += 'Async Error: ' + err + '\n';
    }
  }

  // Pure Function & Immutability
  pureFunctionExample() {
    const arr = [1, 2, 3];
    const newArr = [...arr, 4];

    this.output += 'Original: ' + arr + '\n';
    this.output += 'New Array (Immutable): ' + newArr + '\n';

    const sum = arr.reduce((acc, n) => acc + n, 0);
    this.output += 'Sum (Pure): ' + sum + '\n';
  }

  // map / filter / reduce
  mapFilterReduceExample() {
    const numbers = [1, 2, 3, 4, 5];

    this.output += 'Squares: ' + numbers.map(n => n * n) + '\n';
    this.output += 'Evens: ' + numbers.filter(n => n % 2 === 0) + '\n';
    this.output += 'Sum: ' + numbers.reduce((a, b) => a + b, 0) + '\n';
  }

  // Inheritance
  inheritanceExample() {
    class Animal {
      constructor(public name: string) {}
      speak() {
        return `${this.name} makes a noise`;
      }
    }

    class Dog extends Animal {
      speak() {
        return `${this.name} barks`;
      }
    }

    const dog = new Dog('Rex');
    this.output += dog.speak() + '\n';
  }
}
