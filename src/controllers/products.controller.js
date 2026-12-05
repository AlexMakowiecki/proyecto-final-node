import * as productsService from '../services/products.service.js'

export const getAllProducts = async (req, res) => {
    try {
        const products = await productsService.getAllProducts()
        res.status(200).json(products)
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener los productos' })
    }
}

export const getProductById = async (req, res) => {
    try {
        const product = await productsService.getProductById(req.params.id)
        if (!product) {
            return res.status(404).json({ message: 'Producto no encontrado' }) 
        }
        res.status(200).json(product)
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener el producto' })
    }
}

export const createProduct = async (req, res) => {
    try {
        const { name, price, category } = req.body || {}
        if (!name || typeof price !== 'number' || price < 0 || !category) {
            return res.status(400).json({ message: 'Datos invalidos: se requiere name, price (numero mayor o igual a 0) y category'})
        }
        const newProduct = await productsService.createProduct({ name, price, category })
        res.status(201).json(newProduct)
    } catch (error) {
        res.status(500).json({ message: 'Error al crear el producto' })
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const product = await productsService.getProductById(req.params.id)
        if (!product) {
            return res.status(404).json({ message: 'Producto no encontrado' })
        }
        await productsService.deleteProduct(req.params.id)
        res.status(200).json({ message: 'Producto eliminado' })
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar el producto' })
    }
}