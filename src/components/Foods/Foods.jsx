import { useEffect, useState } from "react"
import style from "./Foods.module.css"
import { apiCategories } from "../../service/categoriesApi"

const Foods = (props) => {
    // Деструктуризация
    const { category } = props
    const[meals, setMeals] = useState([])

    useEffect(() => {
        apiCategories.getFoodsByCategory(category).then( data => {
            console.log(data);
            setMeals(data)
            
        })
    }, [category])

    if (meals?.length === 0  || meals  == null) {
        return <h3>Laoding ...</h3>
    }

    return (
        <div>
            <h1>{category}</h1>
            <div style={{display:"flex",gap:"10px", }}>
            {meals?.map(food => {
                return (
                    <div>
                        <img width={200} src={food.strMealThumb} alt="" />
                    </div>
                )
            })}
            </div>
        </div>
    )
}

export default Foods


