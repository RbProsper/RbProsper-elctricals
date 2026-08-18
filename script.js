/* =========================================
   RBPROSPER ELECTRICALS
   Main Application JavaScript
========================================= */


const menuBtn = document.getElementById("menuBtn");
const dropdownMenu = document.getElementById("dropdownMenu");

const homePage = document.getElementById("home");
const contentPage = document.getElementById("contentPage");

const content = document.getElementById("content");
const backBtn = document.getElementById("backBtn");

const exploreBtn = document.getElementById("exploreBtn");


/* =========================================
   MENU BUTTON
========================================= */

menuBtn.addEventListener("click", function () {

    dropdownMenu.classList.toggle("active");

});


/* =========================================
   CONTENT FOR MENU ITEMS
========================================= */

const pages = {

    configuration: `
        <div class="content-box">

            <h1>1. Circuit Configuration</h1>

            <p>
                Electrical circuits can be arranged in different
                configurations depending on the purpose of the
                electrical system.
            </p>

            <h2>Series Circuit</h2>

            <p>
                Components are connected one after another in a
                single path for electric current.
            </p>

            <h2>Parallel Circuit</h2>

            <p>
                Components are connected across separate branches,
                allowing current to have multiple paths.
            </p>

            <h2>Common Circuit Components</h2>

            <ul>
                <li>Power source</li>
                <li>Switch</li>
                <li>Fuse</li>
                <li>Resistor</li>
                <li>Lamp</li>
                <li>Socket outlet</li>
                <li>Protective devices</li>
            </ul>

        </div>
    `,


    guidelines: `
        <div class="content-box">

            <h1>2. Home Electrification Guidelines</h1>

            <p>
                Domestic electrical installations should be
                properly planned and installed according to
                applicable electrical standards and regulations.
            </p>

            <h2>Important Guidelines</h2>

            <ul>
                <li>Plan the electrical load before installation.</li>
                <li>Use appropriately rated cables.</li>
                <li>Provide suitable circuit protection.</li>
                <li>Ensure proper earthing/grounding.</li>
                <li>Use quality switches and socket outlets.</li>
                <li>Avoid overloading electrical outlets.</li>
                <li>Have installations inspected by qualified professionals.</li>
            </ul>

        </div>
    `,


    gadgets: `
        <div class="content-box">

            <h1>3. Electrical Installation Gadgets and Components</h1>

            <p>
                Electrical installation requires appropriate tools,
                equipment and components.
            </p>

            <h2>Common Installation Tools</h2>

            <ul>
                <li>Insulated screwdrivers</li>
                <li>Combination pliers</li>
                <li>Long-nose pliers</li>
                <li>Wire stripper</li>
                <li>Voltage tester</li>
                <li>Multimeter</li>
                <li>Cable cutter</li>
            </ul>

            <h2>Common Components</h2>

            <ul>
                <li>Electrical cables</li>
                <li>Switches</li>
                <li>Socket outlets</li>
                <li>Distribution boards</li>
                <li>Fuses</li>
                <li>Circuit breakers</li>
                <li>Light fittings</li>
                <li>Junction boxes</li>
            </ul>

        </div>
    `,


    safety: `
        <div class="content-box">

            <h1>4. Electrical Safety Measures</h1>

            <p>
                Electrical work can be dangerous. Always follow
                appropriate safety procedures and applicable
                electrical regulations.
            </p>

            <h2>Safety Rules</h2>

            <ul>
                <li>Switch off and isolate power before working.</li>
                <li>Never work on exposed live conductors.</li>
                <li>Use properly insulated tools.</li>
                <li>Keep electrical equipment away from water.</li>
                <li>Do not overload sockets or circuits.</li>
                <li>Replace damaged cables and plugs.</li>
                <li>Use appropriate protective equipment.</li>
                <li>Ensure proper earthing and circuit protection.</li>
                <li>Use a qualified electrician for electrical work that requires professional expertise.</li>
            </ul>

        </div>
    `
};


/* =========================================
   OPEN MENU PAGE
========================================= */

const menuItems = document.querySelectorAll(
    ".dropdown-menu button"
);

menuItems.forEach(function (item) {

    item.addEventListener("click", function () {

        const section = item.getAttribute("data-section");

        content.innerHTML = pages[section];

        homePage.classList.add("hidden");
        contentPage.classList.remove("hidden");

        dropdownMenu.classList.remove("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});


/* =========================================
   BACK HOME BUTTON
========================================= */

backBtn.addEventListener("click", function () {

    contentPage.classList.add("hidden");
    homePage.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================================
   EXPLORE BUTTON
========================================= */

exploreBtn.addEventListener("click", function () {

    homePage.scrollTo({
        top: 450,
        behavior: "smooth"
    });

});


/* =========================================
   CLOSE MENU WHEN CLICKING OUTSIDE
========================================= */

document.addEventListener("click", function (event) {

    if (
        !menuBtn.contains(event.target) &&
        !dropdownMenu.contains(event.target)
    ) {
        dropdownMenu.classList.remove("active");
    }

});


/* =========================================
   KEYBOARD ACCESSIBILITY
========================================= */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        dropdownMenu.classList.remove("active");
    }

});