import React from 'react'
import { Link } from 'react-router-dom'
import {HiOutlineArrowNarrowRight} from 'react-icons/hi'

const About = () => {
  return (
    <section className='about' id='about'>
      <div className="container">
        <div className="banner">
            <div className="top">
                <h1 className='heading'>ABOUT US</h1>
                <p>The only thing we are serious about is food.</p>
            </div>
            <p className='mid'>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maxime, at. Dicta asperiores delectus id qui doloremque voluptate quos labore laudantium. Magnam minus voluptates ducimus quo? Laudantium quisquam distinctio doloribus amet.
                Deleniti sapiente at asperiores suscipit nulla, aliquid in omnis odit? Eaque ducimus fugit, nulla maiores rem ratione adipisci, aliquam quae dignissimos culpa, beatae repudiandae vitae inventore quis minus asperiores quia.
                Labore repudiandae deleniti ipsum asperiores. Unde veritatis doloribus iusto autem voluptatem neque incidunt necessitatibus optio est ullam temporibus corporis repellendus ad, animi saepe harum ab cumque. Impedit aperiam cum atque!
                Laboriosam assumenda animi rerum quibusdam vero delectus ducimus aspernatur, officiis sequi voluptatibus error consequuntur similique! Debitis, consectetur saepe neque officiis sunt commodi rerum illum quia quam fuga incidunt asperiores hic?
                Facere sit suscipit beatae iste ipsum inventore vero expedita quo saepe tempora at possimus cum nulla quisquam a et ipsa quam porro accusantium sequi numquam aspernatur, illum ab. Deleniti, voluptatum.
            </p>
            <Link to={"/"}>Explore Menu{" "} <span><HiOutlineArrowNarrowRight/></span></Link>
        </div>
        <div className="banner">
            <img src="about.png" alt="about"/>
        </div>
      </div>
    </section>
  )
}

export default About
