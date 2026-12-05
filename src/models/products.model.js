import { db } from '../data/data.js'
import {
    collection, 
    getDocs, 
    getDoc, 
    addDoc, 
    deleteDoc, 
    doc
} from 'firebase/firestore'

const productsCollection = collection(db, 'products')

export const getAllProducts = async () => {
  const querySnapshot = await getDocs(productsCollection)
  const products = []
  querySnapshot.forEach((doc) => {
    products.push({ id: doc.id, ...doc.data() })
  })
  return products
}

export const getProductById = async (id) => {
  const productDoc = await getDoc(doc(productsCollection, id))
  if (productDoc.exists()) {
    return { id: productDoc.id, ...productDoc.data() }
  }
  return null
}

export const saveProduct = async (product) => {
  const ref = await addDoc(productsCollection, product)
  return { id: ref.id, ...product }
}

export const deleteProduct = async (id) => {
  await deleteDoc(doc(productsCollection, id))
}

