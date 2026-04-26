let turnButton;
let formatSelect;
let saveButton;
let mirrorMode;
let titleInput;
let addTitle;
let footerInput;
let addFooter;
let clearCanvas;
let gridSlider;
let colorPicker1, colorPicker2;
let minSize, maxSize;
let shapeSwitcher;
let moreFunctionsButton;
let moreFunctions = false;

function setupSidebar() {
  // const title = createP("MIRROR DRAW TOOL");
  // title.parent("sidebar");

  // const desc = createP("Draw with your mouse and edit text in. Changing any parameters will erase anything! It's a destructive process on purpose. Don't fear to delete stuff. You can always save an image.");
  // desc.parent("sidebar");

  titleInput = createInput("Embrace the Process");
  titleInput.parent("1");
  titleInput.changed(() => drawTitle());

  addTitle = createButton("");
  addTitle.parent("1");
  addTitle.class("addButton");
  addTitle.mousePressed(() => {
    drawTitle();
  });

  footerInput = createInput("Limitation leads into Creativity");
  footerInput.parent("sidebar");
  footerInput.changed(() => drawFooter());

  addFooter = createButton("Add Footer Text");
  addFooter.parent("sidebar");
  addFooter.mousePressed(() => {
    drawFooter();
  });

  gridSlider = createSlider(0.1, width, 5);
  gridSlider.parent("sidebar");

  let r = floor(random(255));
  let g = floor(random(255));
  let b = floor(random(255));

  colorPicker1 = createColorPicker(`rgb(${r},${g},${b})`);
  colorPicker1.parent("sidebar");

  r = floor(random(255));
  g = floor(random(255));
  b = floor(random(255));
  colorPicker2 = createColorPicker(`rgb(${r},${g},${b})`);
  colorPicker2.parent("sidebar");

  minSize = createSlider(1, 10, 2);
  minSize.parent("sidebar");
  maxSize = createSlider(1, 500, 80);
  maxSize.parent("sidebar");

  switchShape = createButton("Switch Shape");
  switchShape.parent("sidebar");
  switchShape.mousePressed(() => {
    switchShape = !switchShape;
  });

  mirrorMode = createSelect("Mirror Mode");
  mirrorMode.parent("sidebar");
  mirrorMode.option("Mirror X+Y");

  mirrorMode.option("Mirror X");
  mirrorMode.option("Mirror Y");
  mirrorMode.changed(() => {
    newCanvas();
  });

  formatSelect = createSelect("Format Select");
  formatSelect.parent("sidebar");
  formatSelect.option("16:9 Full-HD");
  formatSelect.option("4:3 Full-HD");
  formatSelect.option("1:1 Full-HD");
  formatSelect.option("DIN A6");
  formatSelect.option("DIN A5");
  formatSelect.option("DIN A4");
  formatSelect.option("DIN A3");
  /*formatSelect.selected("4:3 Full-HD");*/

  formatSelect.changed(() => {
    switch (formatSelect.selected()) {
      case "16:9 Full-HD":
        currentFormat = formats.web_16_9;
        break;
      case "4:3 Full-HD":
        currentFormat = formats.web_4_3;
        break;
      case "1:1 Full-HD":
        currentFormat = formats.web_1_1;
        break;
      case "DIN A6":
        currentFormat = formats.a6;
        break;
      case "DIN A5":
        currentFormat = formats.a5;
        break;
      case "DIN A4":
        currentFormat = formats.a4;
        break;
      case "DIN A3":
        currentFormat = formats.a3;
        break;
    }
    newCanvas();
  });

  turnButton = createButton("Switch Direction");
  turnButton.parent("sidebar");
  turnButton.mousePressed(() => {
    turnCanvas();
  });

  clearCanvas = createButton("Clear Canvas");
  clearCanvas.parent("sidebar");
  clearCanvas.mousePressed(() => {
    setBackground();
  });

  saveButton = createButton("Save Image");
  saveButton.parent("sidebar");
  saveButton.mousePressed(() => {
    saveCanvas(cnv, "A MIRROR IMAGE", "png");
  });

  moreFunctionsButton = createButton("Do you really need more functions?");
  moreFunctionsButton.parent("sidebar");
  moreFunctionsButton.mousePressed(() => {
    moreFunctions = !moreFunctions;
  });
}
