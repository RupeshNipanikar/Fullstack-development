import http from 'node:http'
import { getDataFromDB } from './db.js'
import { sendJSONResponse } from './sendJSONResponse.js'
import { getDataByPathParams } from './getDataByPathParams.js'

const PORT = 8000

const error ={
            error: "not found",
            message: "The requested route does not exist"
        }

const server = http.createServer( async (req, res) => {
    const destinations =await getDataFromDB()
    
    
    if(req.url === '/api' && req.method === 'GET'){

        sendJSONResponse(res, 200, destinations)
        
    }
    else if(req.url.startsWith('/api/continent') && req.method === 'GET' ){
        const continent = req.url.split('/').pop()
        const filteredData =  getDataByPathParams(destinations, 'continent', continent) 
         
            sendJSONResponse(res, 200, filteredData)


    }
    else if(req.url.startsWith('/api/country') && req.method === 'GET' ){
        const country = req.url.split('/').pop()
        
        const filteredData = getDataByPathParams(destinations, 'country', country)
        
            sendJSONResponse(res, 200, filteredData)


    }
    else{
        sendJSONResponse(res, 404, error)

    }

})

server.listen(PORT, () => console.log(`Serrver is running on PORT: ${PORT}`))