
// Display Current Year in Footer

const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML =
        `&copy; ${new Date().getFullYear()} P.Saifalikhan | Personal Portfolio`;
}
