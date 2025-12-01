import berries from './assets/berries.png';
import grass from './assets/grass.jpg';

function drawImage(context: CanvasRenderingContext2D, imgSrc: string, x: number, y: number, size: number) {
  const image = new Image();
  image.src = imgSrc;
  image.onload = () => {
    context.drawImage(image, x, y, size, size);
  };
}

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {

  // Пример использования изображения, импортированного через Webpack
  const app = document.getElementById('app') as HTMLCanvasElement;
  const context = app.getContext('2d');

  if (!context) {
    return;
  }

  const berrySize = 64;

  drawImage(context, grass, 0, 0, app.width);

  for (let i = 0; i < 10; i++) {
    const randomX = Math.random() * (app.width - berrySize);
    const randomY = Math.random() * (app.height - berrySize);
    drawImage(context, berries, randomX, randomY, berrySize);
  }
});
