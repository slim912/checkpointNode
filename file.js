const fs = require('fs')

fs.writeFile('Welcome.txt', 'Hello Node', {encoding:'utf8', flag:'w+'}, () =>  {
    console.log('done')
});