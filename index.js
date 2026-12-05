import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'

const app = express()

app.use(cors())
app.use(bodyParser.json())

app.use((req, res) => {
    res.status(404).json({ message: 'Ruta no encontrada' })
})

const PORT = 3000
app.listen(PORT, () => console.log(`http://localhost:${PORT}`))