import axios from "../Axios"

class CategoriesApi {
    async getCategories() {
        const { data } = await axios.get("/categories.php")
        return data.categories
    }

    async getFoodsByCategory(category) {
        const { data } = await axios.get("/filter.php?c=" + category)
        return data.meals
    }
}

export const apiCategories = new CategoriesApi()