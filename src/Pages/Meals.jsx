import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Meals() {
  const [meals, setMeals] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const response = await axios.get('https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood');
        setMeals(response.data.meals);
      } catch (error) {
        console.error(error);
      }
    };
    fetchMeals();
  }, []);

  // Filter meals based on searchTerm
  const filteredMeals = meals.filter(meal =>
    meal.strMeal.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h1>Seafood Meals</h1>

      {/*  Search Input */}
      <input
        type="text"
        placeholder="Search meal..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: "10px", marginBottom: "20px", width: "300px" }}
      />

      {/*  Display Filtered Meals */}
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {filteredMeals.map((meal) => (
            <Link to={`/meal/${meal.idMeal}`} style={{ textDecoration: 'none', color: 'black' }}>
          <div key={meal.idMeal} style={{ margin: '20px' }}>
            <img src={meal.strMealThumb} alt={meal.strMeal} width={200} />
            <p>{meal.strMeal}</p>
          </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Meals;
