function scrollToSection(id){
    document.getElementById(id).scrollIntoView({behavior:"smooth"});
}

function enableEditing() {
    document.querySelectorAll(".editable").forEach(el => {
        el.contentEditable = true;
        el.style.outline = "2px dashed #00eaff";
    });

    document.querySelectorAll("img").forEach(img => {
        img.style.outline = "2px dashed #00eaff";
        img.style.cursor = "pointer";

        img.onclick = function () {
            let fileInput = document.createElement("input");
            fileInput.type = "file";
            fileInput.accept = "image/*";

            fileInput.onchange = e => {
                let file = e.target.files[0];
                let reader = new FileReader();
                reader.onload = () => img.src = reader.result;
                reader.readAsDataURL(file);
            };

            fileInput.click();
        };
    });

    document.getElementById("edit-btn").style.display = "none";
    document.getElementById("save-btn").style.display = "block";

    alert("Editing enabled!");
}

function saveEditing() {
    document.querySelectorAll(".editable").forEach(el => {
        el.contentEditable = false;
        el.style.outline = "none";
    });

    document.querySelectorAll("img").forEach(img => {
        img.style.outline = "none";
        img.style.cursor = "default";
        img.onclick = null;
    });

    document.getElementById("edit-btn").style.display = "block";
    document.getElementById("save-btn").style.display = "none";

    alert("Changes saved!");
}
