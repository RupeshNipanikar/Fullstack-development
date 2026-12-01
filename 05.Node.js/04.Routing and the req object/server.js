import http from 'node:http'

const PORT=8000
const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'plain/text')
    res.write('this is from res.write \n')
    
   if(req.url === '/api' && req.method === 'GET'){
        res.end('This is from the server')
   }
   
})

server.listen(PORT, () => console.log('Server is running')
)
