const default_user = {
    id: 1,
    email: 'user@email.com',
    password: '123'
}

export const validateCredentials = async (email, password) => {
    if (email === default_user.email && password === default_user.password){
        return { id: default_user.id, email: default_user.email }
    }
    return null
}