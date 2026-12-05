import * as authService from '../services/auth.service.js'

export const login = async (req, res) => {
    try {
        const { email, password } = req.body || {}
        if (!email || !password){
            return res.status(400).json({ message: 'Se requieren email y password' })
        }
        const user = await authService.validateCredentials(email, password)
        if (!user) {
            return res.status(401).json({ message: 'Credenciales invalidas' })
        }
        res.status(200).json({ message: 'Login correcto' })
    } catch (error) {
        res.status(500).json({ message: 'Error al iniciar sesion'})
    }
}