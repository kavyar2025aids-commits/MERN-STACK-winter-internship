import axios from "axios";
const api=axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com/posts',
    timeout: 10000
});

export default api;