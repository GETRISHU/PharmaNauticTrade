import React from 'react'
import Header from '../Components/Header'
import SpecialityMenu from '../Components/SpecialityMenu'
import TopDoctors from '../Components/TopCompany'
import Banner from '../Components/Banner'
import TopSellingMed from '../Components/TopSellingMed'

const Home = () => {
  return (
    <div>
      <Header />
      <SpecialityMenu />
      <TopDoctors />
      <TopSellingMed />
      <Banner />
    </div>
  )
}

export default Home