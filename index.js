import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'

import productsRouter from './src/routes/products.routes.js'
import authRouter from './src/routes/auth.routes.js'

import { authentication } from './src/middlewares/authentication.js'

const app = express()

app.use(cors())
app.use(bodyParser.json())

app.use('/auth', authRouter)
app.use('/api', authentication, productsRouter)

app.use((req, res) => {
    res.status(404).json({ message: 'Ruta no encontrada' })
})

const PORT = 3000
app.listen(PORT, () => console.log(`http://localhost:${PORT}`))

export default app