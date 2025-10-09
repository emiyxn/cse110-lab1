import Konva from 'konva';

// first we need to create a stage
const stage = new Konva.Stage({
    container: 'container',
    width: window.innerWidth,
    height: window.innerHeight
});

// then create layer
const layer = new Konva.Layer();
stage.add(layer);

// create our shape
const lemon = new Konva.Shape({
 sceneFunc: function (context, shape) {
const x = stage.width() / 2;
const y = stage.height() / 2;
context.beginPath();
// start at left middle of lemon
context.moveTo(x - 100, y);
// upper-left curve towards top center
context.quadraticCurveTo(x - 40, y - 75, x, y - 70);
// upper-right curve towards right center
context.quadraticCurveTo(x + 40, y - 75, x + 100, y);
// lower-left curve toward bottom center
context.quadraticCurveTo(x + 40, y + 75, x, y + 70);
// lower-right curve towards left center
context.quadraticCurveTo(x - 40, y + 75, x - 100, y);
context.closePath();
context.fillStrokeShape(shape);
},
fill: 'yellow',
stroke: 'black',
strokeWidth: 6,
draggable: true
});

// cursor changes
lemon.on('mouseover', () => {
    stage.container().style.cursor = 'pointer';
});

lemon.on('mouseout', () => {
    stage.container().style.cursor = 'default';
});

// set transform origin to center of shape
lemon.offsetX(stage.width() - 500);
lemon.offsetY(stage.height() - 500);

// scale up on click and hold
lemon.on('mousedown touchstart', () => {
    lemon.to({
        scaleX: 1.5,
        scaleY: 1.5,
        duration: 0.1
    });
});

// revert to orginal on release
lemon.on('mouseup touchend', () => {
    lemon.to({
      scaleX: 1,
      scaleY: 1,
      duration: 0.1
    });
});

// add the shape to the layer
layer.add(lemon);

// add layer to the stage
stage.add(layer);
