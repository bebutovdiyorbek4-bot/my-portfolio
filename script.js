const menuItems =
document.querySelectorAll(".menu-item");

const sections =
document.querySelectorAll(".section");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        // ACTIVELARNI O'CHIRISH

        menuItems.forEach(menu => {
            menu.classList.remove("active");
        });

        sections.forEach(section => {
            section.classList.remove("active-section");
        });

        // ACTIVE QO'SHISH

        item.classList.add("active");

        // SECTION OCHISH

        const sectionId =
        item.getAttribute("data-section");

        document
        .getElementById(sectionId)
        .classList.add("active-section");

    });

});