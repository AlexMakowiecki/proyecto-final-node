import express from 'express'
import { 
    getAllProducts,
    getProductById,
    createProduct,
    deleteProduct
} from '../controllers/products.controller.js'

const router = express.Router()

router.get('/products', getAllProducts)
router.get('/products/:id', getProductById)
router.post('/products/create', createProduct)
router.delete('/products/:id', deleteProduct)

export default router