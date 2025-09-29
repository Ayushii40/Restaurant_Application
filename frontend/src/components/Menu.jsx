import React from 'react';
import { data } from '../restApi.json';

const Menu = () => {
  return (
    <section className='menu' id='menu'>
      <div className="container">
        <div className="heading_section">
          <h1 className='heading'>POPULAR DISHES</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, hic voluptate doloribus maxime illum itaque earum, eveniet iusto, eius est maiores ex accusantium! Molestiae quis, at debitis rerum quidem enim!
          Cum blanditiis qui eum magnam quaerat quam porro voluptas illo quia, error, est excepturi sequi amet fuga. Ex asperiores repellat laborum obcaecati? Eum ratione deleniti asperiores, velit illo nemo voluptatibus.
          Dicta cupiditate ipsum temporibus, quos eius a officiis accusantium maiores commodi? Perferendis illum omnis molestias porro laborum suscipit, corrupti vel corporis debitis neque voluptas quasi nihil explicabo asperiores veritatis nisi.
          Quibusdam voluptatibus voluptatum cum sit tempore illum sunt omnis, culpa ipsa animi sapiente dolore excepturi non, corporis, veniam incidunt in ea. Vitae consectetur voluptas eius aliquam dolor fugit sequi reiciendis!
          Expedita repellat ducimus mollitia, adipisci quos dolorem, consectetur vero vel nihil incidunt, est labore soluta iste aliquid pariatur accusantium ullam perspiciatis dolores nisi quidem. Facere tenetur ut dicta adipisci id.</p>
        </div>
        <div className="dishes_container">
          {data[0].dishes.map((element)=>{
            return(
              <div className="card" key={element.id}>
                <img src={element.image} alt={element.title} />
                <h3>{element.title}</h3>
                <button>{element.category}</button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Menu
