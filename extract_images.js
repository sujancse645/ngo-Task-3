const fs = require('fs');

const content = fs.readFileSync('C:\\Users\\sujan l\\.gemini\\antigravity\\brain\\ece93200-79d8-4a57-87e4-03b5227d2d6d\\.system_generated\\steps\\29\\content.md', 'utf8');

const regex = /https:\/\/inamigosfoundation\.org\.in\/[^\s"']+\.(jpg|jpeg|png)/gi;
let matches = content.match(regex);
if (matches) {
    matches = [...new Set(matches)]; // unique
    fs.writeFileSync('images.txt', matches.join('\n'));
} else {
    fs.writeFileSync('images.txt', 'no matches found');
}
