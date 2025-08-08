const http = require('http');

http.get('http://localhost:3001/', (res) => {
  console.log(`Status Code: ${res.statusCode}`);
  res.on('data', (chunk) => {
    console.log(`Body: ${chunk}`);
  });
}).on('error', (e) => {
  console.error(`Error: ${e.message}`);
});
