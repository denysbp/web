const balloon = $(".ballon");
const colors = ["red", "green", "blue", "black"];
let size = 200;
let color = 0;

function updateBalloon(direction) {
    color = (color + direction + colors.length) % colors.length;
    balloon.css({ width: size, height: size, backgroundColor: colors[color] });
}

balloon.on("click", function () {
    size += 10;
    if (size > 420) size = 200;
    updateBalloon(1);
});

balloon.on("mouseleave", function () {
    size = Math.max(200, size - 5);
    updateBalloon(-1);
});
