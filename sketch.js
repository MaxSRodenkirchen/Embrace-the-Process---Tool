//TODOs: Switch Shape, Random Values

let mirror;
let cnv;
let font;
let strokeScale = 20;
let animate = -1;
let animateSpeed = 0.05;

let grid = 20;
let bgColorM;

let color1, color2;

let mainFont;

let mx, my;

let switchShape;

const formats = {
  // DIN-Formate (in Pixel bei 300 DPI)
  a6: { x: 1240, y: 1748 },
  a5: { x: 1748, y: 2480 },
  a4: { x: 2480, y: 3508 },
  a3: { x: 3508, y: 4961 },
  a2: { x: 4961, y: 7016 },
  a1: { x: 7016, y: 9933 },
  a0: { x: 9933, y: 14043 },

  web_16_9: { x: 1920, y: 1080 }, // Full-HD Landscape
  web_4_3: { x: 1440, y: 1080 }, // 4:3 Landscape
  web_1_1: { x: 1080, y: 1080 }, // Quadratisch
};

let currentFormat = formats.a6;

function setup() {
  setupSidebar();

  cnv = createCanvas(currentFormat.x, currentFormat.y);
  cnv.parent("p5-container");

  colorMode(HSB, 100);
  //pixelDensity(1);
  //frameRate(15);
  color1 = colorPicker1.color();
  color2 = colorPicker2.color();
  bgColor = color(17, 0, 100);

  setBackground();
  mainFont = loadFont("Graebenbach-Bold.ttf");

  if (random(10) > 5) {
    switchShape = true;
  }
}

function draw() {
  mx = map(mouseX, 0, width, 0, 1);
  my = map(mouseY, 0, height, 0, 1);
  grid = gridSlider.value();
  color1 = colorPicker1.color();
  color2 = colorPicker2.color();

  push();
  translate(width / 2, height / 2);

  strokeScale = map(sin(animate), -1, 1, minSize.value(), maxSize.value());
  if (mouseIsPressed) {
    animate += animateSpeed;
    switch (mirrorMode.selected()) {
      case "Mirror X":
        mirrorX(drawShape());
        break;
      case "Mirror Y":
        mirrorY(drawShape());
        break;
      case "Mirror X+Y":
        mirrorXY(drawShape());
        break;
    }
  } else {
    animate = -1;
  }

  function drawShape() {
    fill(lerpColor(color1, color2, sin(animate - 1)));
    stroke(lerpColor(color1, color2, sin(animate)));
    //strokeWeight(map(sin(animate), 0, 1, 2,20));
    return () => {
      ellipse(
        floor(mouseX / grid) * grid - width / 2,
        floor(mouseY / grid) * grid - height / 2,
        strokeScale
      );
      rectMode(CENTER);
  if(switchShape){
          rect(
        floor(mouseX / grid) * grid - width / 2,
        floor(mouseY / grid) * grid - height / 2,
        strokeScale
      );
  }

    };
  }
  pop();
}

function mirrorX(drawFunction) {
  drawFunction();
  push();
  scale(1, -1);
  drawFunction();
  pop();
}

function mirrorY(drawFunction) {
  drawFunction();
  push();
  scale(-1, 1);
  drawFunction();
  pop();
}

function mirrorXY(drawFunction) {
  push();
  scale(1, 1);
  drawFunction();
  pop();
  push();
  scale(-1, 1);
  drawFunction();
  pop();
  push();
  scale(-1, -1);
  drawFunction();
  pop();
  push();
  scale(1, -1);
  drawFunction();
  pop();
}

function turnCanvas() {
  let x = currentFormat.x;
  let y = currentFormat.y;

  currentFormat.x = y;
  currentFormat.y = x;

  newCanvas();
}

function newCanvas() {
  resizeCanvas(currentFormat.x, currentFormat.y);
  setBackground();
}

function setBackground() {
  background(lerpColor(color1, color2, 0.5));
}

function drawTitle() {
  push();
  //textFont(mainFont);
  //  blendMode(SUBTRACT)
  fill(lerpColor(color1, color2, 0));
  stroke(lerpColor(color1, color2, 1));
  strokeWeight(20);

  textStyle(BOLD);

  textWrap(WORD);
  textLeading(200);

  textSize(240);
  text(titleInput.value(), 50, 250, width - 1050);
  pop();
}

function drawFooter() {
  push();
  // blendMode(OVERLAY)
  //textStyle(BOLD);
  fill(lerpColor(color1, color2, 0));
  stroke(lerpColor(color1, color2, 1));
  strokeWeight(2);

  textWrap(WORD);
  textLeading(200);

  textSize(24);
  text(footerInput.value(), 50, height - 100, width - 50);
  pop();
}
