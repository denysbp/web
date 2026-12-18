const list = $("#ft_list");

function saveTasks() {
    const tasks = list.children().map(function () {
        return $(this).text();
    }).get();
    const data = encodeURIComponent(JSON.stringify(tasks));
    document.cookie = "ft_list=" + data + "; Max-Age=31536000; SameSite=Lax";
}

const cookie = document.cookie.split("; ").find(item => item.startsWith("ft_list="));
if (cookie) {
    const tasks = JSON.parse(decodeURIComponent(cookie.slice(8)));
    tasks.forEach(task => $("<div>").text(task).appendTo(list));
}

$("button").on("click", function () {
    const task = prompt("What do you need to do?");
    if (!task || !task.trim()) return;
    $("<div>").text(task.trim()).prependTo(list);
    saveTasks();
});

list.on("click", "div", function () {
    if (confirm("Remove this task?")) {
        $(this).remove();
        saveTasks();
    }
});
