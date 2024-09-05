import React from 'react'

const HeaderSection = ({image}) => {
    return (
        <section className='headerSection' style={{backgroundImage: `url(${image})`}}></section>
    )
}

export default HeaderSection