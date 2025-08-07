import cars from "../assets/cars.png"
import properties from "../assets/properties.png"
import artworks from "../assets/artworks.png"
import instruments from "../assets/instruments.png"
import defaultCar from "../assets/defaultCar.png"
import jewelry from "../assets/jewelry.png"
import avater from "../assets/avatar.png"

export const categoriesItem = [
    {
        name:"Properties",
        image: properties
    },
    {
        name:"Artworks",
        image: artworks
    },
    {
        name:"Cars",
        image: cars
    },
    {
        name:"Instruments",
        image: instruments
    }
]

export const itemList = [
    {
        id:1,
        name:"Aston Martin DBR1",
        startingPrice:"$2,000,000",
        endTime:"08h 30m 24s",
        description:"The Aston Martin DBR1 is a legendary sports racing car, primarily known for its victory at the 1959 24 Hours of Le Mans, which remains Aston Martin's only outright win at the endurance classic. ",
        image: [
            defaultCar,defaultCar
        ],
        bidders:[
            {
                name:"John Doe",
                amount:"$3,200,000",
                dateTime:"30min ago"
            },
            {
                name:"Daniel Smith",
                amount:"$2,700,000",
                dateTime:"20min ago"
            }
        ]
    },
    {
        id:2,
        name:"Protea Princess Solitaire Diamond",
        startingPrice:"$2,000,000",
        endTime:"08h 30m 24s",
        description:"The Aston Martin DBR1 is a legendary sports racing car, primarily known for its victory at the 1959 24 Hours of Le Mans, which remains Aston Martin's only outright win at the endurance classic. ",
        image: [
            jewelry,jewelry
        ],
        bidders:[
            {
                name:"Daniel Smith",
                amount:"$2,700,000",
                dateTime:"30min ago"
            },
            {
                name:"John Doe",
                amount:"$3,200,000",
                dateTime:"20min ago"
            },
        ]
    },
]

export const me = {
    image:avater,
    name:"Don Makavelli",
    email:"justdoit@email.com",
    username:"Makavelli168",
    address:"119A 12th stree, Sidney, Australia",
    bidWon:5
}



