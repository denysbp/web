const colors = ["red", "blue", "yellow", "orange", "green", "pink"];
let color = 0;
let size = 100;

$("button").on("click", function () {
    size += 10;
    $(this).css({ width: size, height: size });
    $("body").css("background-color", colors[color]);
    color = (color + 1) % colors.length;
});
