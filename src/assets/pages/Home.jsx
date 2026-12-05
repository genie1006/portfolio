import React from 'react'
import { Hero } from '../conponents/Hero'
import { TechStack } from '../conponents/TechStack'
import { Work } from '../conponents/Work'
import { Info } from '../conponents/Info'

export const Home = () => {
  return (
    <main>
      <Hero />
      <TechStack />
      <Work />
      <Info />
    </main>
  )
}
