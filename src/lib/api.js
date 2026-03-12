import axios from 'axios';

// axios instance
const api = axios.create({
    baseURL: 'localhost:3000/',
    timeout: 10000,
    headers: { 'Content-Type': 'application/json'},
});


export async function signUpUser(email, password) {
    const { data } = await api.post(/)
}