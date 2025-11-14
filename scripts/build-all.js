// https://github.com/logankilpatrick/TODO-List-Updater/blob/master/.github/workflows/todo_List.py

const { readFileSync, writeFileSync } = require("fs");

const fileNames = [
    "Channel-Management",
    "Channel-Options",
    "Character-Management",
    "Character-Options",
    "Custom-Sheet-Templates",
    "Manual-Stats",
    "Pathbuilder-Stats",
    "Using-Stats-in-Dice-Rolls",
    "Stat-Bars-and-Dots",
    "Bulk-Import-via-TSV",
    "Color-Management",
    "Dialog",
    "Dice",
    "Dice-Output",
    "Dice-by-Game-System",
    "Dice-Macros",
    "Emoji-Management",
    "Game-Management",
    "Game-Options",
    "Map-Management",
    // "Pathfinder-2e",
    // "Pathfinder-Society",
    "Pathfinder-Starfinder",
    "Post-Currency",
    "Server-Management",
    "Server-Options",
    "RPG-Sage-Admin-Tiers",
    "User-Management",
    "User-Options",
    "Weather-Generator",
];

function readFile(fileName) {
    return readFileSync(`./${fileName}.md`).toString().trim();
}

// start all with Home
let all = readFile("Home");

// add each file in order
fileNames.forEach(fileName => {
    // read file
    const file = readFile(fileName);

    // page header tester
    const cleanFileName = fileName.replace(/[\(\)]/g, char => `\\${char}`).replace(/-/g, "\\s(?:\\/\\s+)?");
    const titleRegex = new RegExp(`#\\s+${cleanFileName}`, "i");
    all += "\n\n";

    // if we don't have the page's header, add it
    if (!titleRegex.test(file)) {
        all += `# ${fileName.replace(/-/g, " ")}\n`;
    }

    // append file to all
    all += file
        // cleanup page header / related first
        .replace(/\[Wiki Home\].*?\n?<br>\n?(\s*Related Topics[^\n]+)?/, '')
        // remove toc from sub pages
        .replace(/#+\s+Table\s+of\s+Contents(\n\s*-[^\n]+)+/i, "")
        ;
});

// file links to all files
fileNames.forEach(fileName => {
    all = all.replace(new RegExp(`\\(\\.\\/${fileName}\\)`, "ig"), `(./One-Page-Wiki#${fileName.toLowerCase()})`);
});

// cleanup extra new lines
all = all.replace(/\n{3,}/g, '\n\n');

// cleanup anchored links
all = all.replace(/\.\/[a-z-]+#/ig, './One-Page-Wiki#');

writeFileSync("./One-Page-Wiki.md", all);
