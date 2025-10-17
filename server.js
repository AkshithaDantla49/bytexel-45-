const express = require('express')
const cors = require('cors')
const os = require('os')
const http = require('http')
const productsRouter = require('./routes/products')

const app = express()
app.use(cors())
app.use(express.json())

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`)
  next()
})

app.use('/products', productsRouter)

const server = http.createServer(app)

server.listen(4000, () => {
  console.log('Server running on port 4000')
  console.log('Platform:', os.platform())
  console.log('CPU Cores:', os.cpus().length)
})