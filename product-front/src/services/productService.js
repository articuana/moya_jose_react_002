const API_BASE_URL = 'http://ec2-3-236-168-225.compute-1.amazonaws.com/api/'
 
const productService = {
    async getAll() {
        try{
            const response = await fetch(`${API_BASE_URL}/products`)
            if (!response.ok) {
                throw new Error('Error fetching products')
            }
            return await response.json()
        } catch (error) {
            console.error(`Error: ${error}`)
            throw error
        }
    }
}