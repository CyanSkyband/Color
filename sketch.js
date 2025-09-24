//Global Variables
let posX,posY,d;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth,windowHeight);

  background('black');

  posX = width/2;
  posY = height/2;
  d = 100;
}

function draw() {
  background(222,90,22,5);
  rectMode(CENTER);
  stroke('red');
  strokeWeight(3);
  fill('cyan');
  circle(posX,posY,d);
  fill('purple');
  circle(posX,posY,d/2);
  stroke('green');
  strokeWeight(5);
  fill('yellow');
  posX = posX+1;
}



