class Counter {
  private count: number = 0;
  private button: HTMLButtonElement;
  private display: HTMLElement;

  constructor() {
    this.button = document.getElementById('clickButton') as HTMLButtonElement;
    this.display = document.getElementById('counter') as HTMLElement;

    this.button.addEventListener('click', () => this.increment());
  }

  private increment(): void {
    this.count++;
    this.updateDisplay();
  }

  private updateDisplay(): void {
    this.display.textContent = `Клики: ${this.count}`;
  }
}

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
  console.log('TypeScript приложение загружено!');
  new Counter();
});
