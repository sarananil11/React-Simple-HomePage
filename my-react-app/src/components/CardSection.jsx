import React from 'react'
import './CardSection.css'

function CardSection() {
    const cards = [
        {title : 'Continental GT 650', text : 'Royal Enfield Continental GT 650 is a cafe racer bike available in 3 variants and 5 colours. The Royal Enfield Continental GT 650 is powered by 648cc BS6 engine which develops a power of 47 bhp and a torque of 52 Nm. With both front and rear disc brakes, Royal Enfield Continental GT 650 comes up with anti-locking braking system. This Continental GT 650 bike weighs 211 kg and has a fuel tank capacity of 12.5 liters.'},
        {title : 'Classic 350', text : 'Royal Enfield Classic 350 is a cruiser bike available in 7 variants and 9 colours. The Royal Enfield Classic 350 is powered by 349cc BS6 engine which develops a power of 20.2 bhp and a torque of 27 Nm. With front disc and rear drum brakes, Royal Enfield Classic 350 comes up with anti-locking braking system. This Classic 350 bike weighs 195 kg and has a fuel tank capacity of 13 liters.'},
        {title : 'Bullet 350', text : 'Royal Enfield Bullet 350 is a street bike available in 4 variants and 6 colours. The Royal Enfield Bullet 350 is powered by 349cc BS6 engine which develops a power of 20.2 bhp and a torque of 27 Nm. With front disc and rear drum brakes, Royal Enfield Bullet 350 comes up with anti-locking braking system. This Bullet 350 bike weighs 195 kg and has a fuel tank capacity of 13 liters.'},
        {title : 'Meteor 350', text : 'Royal Enfield Meteor 350 is a cruiser bike available in 4 variants and 7 colours. The Royal Enfield Meteor 350 is powered by 349.34cc BS6 engine which develops a power of 20.2 bhp and a torque of 27 Nm. With both front and rear disc brakes, Royal Enfield Meteor 350 comes up with anti-locking braking system. This Meteor 350 bike weighs 191 kg and has a fuel tank capacity of 15 liters.'}
    ];
  return (
    <section className="card-section">
        {cards.map((card,index) => (
            <div className="card" key={index} >
                <h3>{card.title}</h3>
                <p>{card.text}</p>
            </div>
        ))}
    </section>
    
  )
}

export default CardSection
