import { delay } from 'framer-motion';
import image1 from '../assets/tabs/image1.png';
import image2 from '../assets/tabs/image2.png';
import image3 from '../assets/tabs/image3.png';
import image4 from '../assets/tabs/image4.png';
export const NavbarMenu=[
    {
        id:1,
        title:'Home',
        link:"/"
    },
    {
        id:2,
        title:'Trainer',
        link:"#"
    },
    {
        id:3,
        title:'Program',
        link:"#"
    },
    {
        id:4,
        title:'Blogs',
        link:'#'
    },
    {
        id:5,
        title:'Pricing',
        link:'#'
    }
]
export const ProductsData=[
    {
        id:1,
        category:'Yoga',
        image:image1,
        info:"info",
        price:"price"
    },
    {
        id:2,
        category:'Fitness',
        image:image2,
        title:"Dumbells",
        info:"info",
        price:"$100"
    },
    {
        id:3,
        category:'Yoga',
        image:image3,
        title:"Yoga Mat",
        info:"info",
        price:"$100"
    },
    {
        id:4,
        category:'Fitness',
        image:image4,
        title:"Yoga Mat",
        info:"info",
        price:"$100"
    },
    {
        id:5,
        category:'Muscles',
        image:image1,
        title:"Yoga Mat",
        info:"info",
        price:"$100"
    },
    {
        id:6,
        category:'Muscles',
        image:image2,
        title:"Yoga Mat",
        info:"info",
        price:"$100"
    },
    {
        id:7,
        category:'Yoga',
        image:image3,
        title:"Yoga Mat",
        info:"info",
        price:"$100"
    },

];
export const TestimonialsData = [
    {
        id:1,
        name:"John Doe",
        text:"This is the best gym I've ever been to!",
        img:"https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
        delay:0.2
    },
    {
        id:2,
        name:"Jane Smith",
        text:"I love the variety of classes offered.",
        img:"https://newprofilepic.photo-cdn.net//assets/images/article/profile.jpg?90af0c8",
        delay:0.5,
    },
    {
        id:3,
        name:"Bob Johnson",
        text:"The trainers are very knowledgeable and helpful.",
        img:"https://i.pinimg.com/236x/61/c7/7a/61c77ac5085d548b40e7ac2020143453.jpg",
        delay:0.8
    },
    {
        id:4,
        name:"Bob Johnson",
        text:"The trainers are Best.",
        img:"https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
        delay:1.1
    },
];