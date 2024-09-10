import React from 'react'

const HeaderSection = ({image, position = 'center'}) => {
    return (
        <section className='headerSection' style={{backgroundImage: `url(${image})`, backgroundPosition: position}}></section>
    )
}

export default HeaderSection