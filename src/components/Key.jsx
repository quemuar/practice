import React from "react";
import pic1 from './../../public/pic1.svg'
import pic2 from './../../public/pic2.svg'
import pic3 from './../../public/pic3.svg'
import pic4 from './../../public/pic4.svg'
import pic5 from './../../public/pic5.svg'
import pic6 from './../../public/pic6.svg'
import pic7 from './../../public/pic7.svg'
import pic8 from './../../public/pic8.svg'


const KeyComponent = () => {
    const KeyElement = [
        {label: 'Квартиры и офисы', price: 'от 100 000 ₽', image: pic1},
        {label: 'Магазины и ТЦ', price: 'от 100 000 ₽', image: pic2},
        {label: 'Фитнес центры', price: 'от 150 000 ₽', image: pic3},
        {label: 'Бассейны', price: 'от 150 000 ₽', image: pic4},
        {label: 'Загородные дома, коттеджи, таунхаусы', price: 'от 200 000 ₽', image: pic5},
        {label: 'Рестораны, кафе, бары', price: 'от 200 000 ₽', image: pic6},
        {label: 'Стоматологии, клиники', price: 'от 200 000 ₽', image: pic7},
        {label: 'Салоны красоты, СПА', price: 'от 100 000 ₽', image: pic8}
    ]
    return(
        
        <div className='grid grid-cols-4 gap-9'>
            {KeyElement.map((element, index) => (
                <div key={index}>
                    <p className='text-2xl'>{element.price}</p>
                    <img src={element.image} alt="!"></img>
                    <p>{element.label}</p>
                </div>
            ))}
        </div>
    )

}

export default KeyComponent