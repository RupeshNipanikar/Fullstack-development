import http from 'node:http'

const PORT = 8000

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/plain')
    res.write('this is some data \n')
    res.write('this is some more data \n')

    res.end('Hello from the server', 'utf-8', () => console.log('response end'))
})

server.listen(PORT, () => console.log(`Server is running on PORT: ${PORT}`)
)