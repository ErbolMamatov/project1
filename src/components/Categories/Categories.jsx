import { apiCategories } from '../../service/categoriesApi'
import styles from './Categories.module.css'
import { useState, useEffect } from "react"
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const Categories = (props) => {
  const { setCategory } = props
  const [categories, setCategories] = useState([])

  useEffect(() => {
    apiCategories.getCategories().then(data => {
      setCategories(data)
      setCategory(data[0].strCategory)
    })
  }, [])

  if (categories.length === 0) {
    return <h1>Loading...</h1>
  }
  return (
    <div>
      <div className={styles.category}>
        <h2>Categories</h2>
        <button>View All Categories</button>
      </div>
      <Swiper className="mySwiper"
        spaceBetween={40}
        slidesPerView={6}
      >
        {categories.map(item => {
          return (

            <SwiperSlide>
              <div onClick={() => {
                setCategory(item.strCategory)
              }} className={styles.card}>
                <img src={item.strCategoryThumb} alt="" />
                <h5>{item.strCategory}</h5>
              </div>
            </SwiperSlide>
          )
        })}
      </Swiper>
    </div>
  )
}

export default Categories