const trainData = {
    x: document.querySelector("#park").clientWidth,
    y: 330,
    timerId: null,
    trainCars: [
        {
            elem: document.querySelector("#engine"),
            spaceFromEngine: 0
        },
        {
            elem: document.querySelector("#passenger1"),
            spaceFromEngine: 90
        },
        {
            elem: document.querySelector("#passenger2"),
            spaceFromEngine: 180
        },
        {
            elem: document.querySelector("#passenger3"),
            spaceFromEngine: 270
        },
        {
            elem: document.querySelector("#passenger4"),
            spaceFromEngine: 360
        },
        {
            elem: document.querySelector("#passenger5"),
            spaceFromEngine: 450
        }
    ]
};
function move() {
    if (trainData.timerId == null) {
        trainData.timerId = setInterval(frame, 50);
    }
}
function frame() {
    trainData.x -= 5;

    if (trainData.x < -550) {
        trainData.x = document.querySelector("#park").clientWidth;
    }
    trainData.trainCars.forEach(function(car) {
        car.elem.style.left =
            trainData.x + car.spaceFromEngine + "px";

        car.elem.style.top = trainData.y + "px";
    });
    console.log(trainData.x);
}
function stopMoving() {
    clearInterval(trainData.timerId);
    trainData.timerId = null;
}