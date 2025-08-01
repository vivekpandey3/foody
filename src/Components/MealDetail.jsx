import React, { useEffect, useState } from 'react'
 import { useParams } from 'react-router-dom'
 import axios from 'axios'

function MealDetail() {
    const {idMeal} = useParams()
    const [meal, setMeal]=useState(null)
    useEffect(() =>{
        const fetchMealDetail =async () =>{
            try {
                const response =await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
                setMeal(response.data.meal[0])
            } catch (error){
                console.error(error)
            }
        }
        fetchMealDetail()
    },[])

    if (!meal) return <p> Loading...</p>
  return (
   <div style={{ padding: '20px' }}>
      <h2>{meal.strMeal}</h2>
      <img src={meal.strMealThumb} alt={meal.strMeal} width={300} />
      <p><strong>Category:</strong> {meal.strCategory}</p>
      <p><strong>Area:</strong> {meal.strArea}</p>
      <p><strong>Instructions:</strong> {meal.strInstructions}</p>
      <a href={meal.strYoutube} target="_blank" rel="noreferrer">Watch Recipe Video</a>
    </div>
  )
}

export default MealDetail