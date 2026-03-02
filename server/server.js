// บรรทัดนี้สำคัญมาก! ดึงค่าจากไฟล์ .env มาใช้งาน
require('dotenv').config();

// Step 1 import ....
const express = require('express')
const app = express()
const morgan = require('morgan')
const { readdirSync } = require('fs')
const cors = require('cors')

// middleware
app.use(morgan('dev'))
app.use(express.json({ limit: '20mb' }))
app.use(cors())

readdirSync('./routes')
    .map((c) => app.use('/api', require('./routes/' + c)))

// Step 2 Start Server
app.listen(5001,
    () => console.log('Server is running on port 5001'))