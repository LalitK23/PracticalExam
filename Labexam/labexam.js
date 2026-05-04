const fs = require('fs');

fs.readFile('input.txt', 'utf-8', (err, data) => {
    if (err) {
        console.error('Error:', err.message);
        return;
    }

    const lines = data.trim().split('\n');
    const totalLines = lines.length;

    let totalWords = 0;
    lines.forEach(line => {
        const words = line.trim().split(/\s+/);
        totalWords += words.filter(word => word.length > 0).length;
    });

    const output = `Total Lines: ${totalLines}\nTotal Words: ${totalWords}`;

    fs.writeFile('output.txt', output, (err) => {
        if (err) {
            console.error('Error writing file:', err.message);
            return;
        }
        console.log('Output written successfully!');
    });
});