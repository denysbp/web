const	button = document.querySelector("button");
let		click = 200;
const colors = [
	"red",
	"green",
	"blue",
	"black",
];
let color = 0;

button.addEventListener("click", () => {
	click += 10
	if (click > 420){
		click = 200;
	}
	color = (color + 1) % colors.length;
	button.style.width = `${click}px`;
	button.style.height = `${click}px`;
	button.style.backgroundColor = colors[color];
});


button.addEventListener("mouseleave", () => {
	click = Math.max(200, click - 5);

	color = (color - 1 + colors.length) % colors.length;

	button.style.width = `${click}px`;
	button.style.height = `${click}px`;
	button.style.backgroundColor = colors[color];
});