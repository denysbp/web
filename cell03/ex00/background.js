const button = document.querySelector("button");
const colors = [
	"red",
	"blue",
	"yellow",
	"orange",
	"green",
	"pink"
];
let color = 0;
let size = 100;
button.addEventListener("click", () => {
    size += 10;

    button.style.width = `${size}px`;
    button.style.height = `${size}px`;
	document.body.style.backgroundColor = colors[color];
	color = (color + 1) % colors.length;

});