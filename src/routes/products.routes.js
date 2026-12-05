import express from 'express'

const router = express.Router()

router.get('/products', (req, res) => {
    res.send('Listado de productos')
})

router.get('/products/:id', (req, res) => {
    res.send(`Producto con id ${ req.params.id }`)
})

router.post('/products/create', (req, res) => {
    res.send('Producto creado')
})

router.delete('/products/:id', (req, res) => {
    res.send(`Producto con id ${ req.params.id } eliminado`)
})

export default router