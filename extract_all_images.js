const fs = require('fs');
const https = require('https');

const fetchUrl = (url) => {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => resolve(data));
        }).on('error', reject);
    });
};

const urls = [
    'https://inamigosfoundation.org.in/',
    'https://inamigosfoundation.org.in/gallery',
    'https://inamigosfoundation.org.in/causes'
];

async function extract() {
    let allImages = new Set();
    const regex = /https:\/\/inamigosfoundation\.org\.in\/[^\s"']+\.(jpg|jpeg|png)/gi;
    
    for (const url of urls) {
        try {
            const html = await fetchUrl(url);
            let matches = html.match(regex);
            if (matches) {
                matches.forEach(m => allImages.add(m));
            }
        } catch (e) {
            console.error(e);
        }
    }
    
    const arr = Array.from(allImages);
    fs.writeFileSync('images_all.txt', arr.join('\n'));
    console.log('Done, found ' + arr.length + ' images');
}
extract();
