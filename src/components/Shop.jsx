
const data = [
    {
    model: "iPhone 12",
    color: "white",
    price: "$599",
    image: "https://static.eldorado.ru/img1/p/b2/619084000.jpg"
    },

    {
    model: "iPhone 13",
    color: "pink",
    price: "$699",
     image: "https://avatars.mds.yandex.net/get-mpic/12366926/2a0000018da23f107ece000670e6e68f4353/orig"
    },

    {
    model: "iPhone 15 Pro",
    color: "white",
    price: "$999",
     image: "https://avatars.mds.yandex.net/i?id=9e0ad5e46dab5df99f6dfb860a6fe593639dcbc4-5305911-images-thumbs&n=13"
    },

    {  
    model: "iPhone 16 Pro",
    color: "white",
    price: "$1099",
     image: "https://avatars.mds.yandex.net/get-mpic/4866824/2a00000192b9fa86ce1c6a042bee8cac8e2c/orig"
    },
]
function Shop  () {
  return (
    <>
    <div>
        <h1 className="text-success">Shop</h1>
     
                   <div className="card-container d-flex gap-3">
                    {
                        data.map( ({ model, color, price, image }) => {
                            return (
                                <>
                                    <div class="card" style={{ width: "18rem" }}>
                                    <img src={image} class="card-img-top" alt="rasm" />
                                    <div class="card-body">
                                        <h5 class="card-title"> {model} </h5>
                                        <p class="card-text"> {color} </p>
                                        <p class="card-text"> ${price} </p>
                                        <a href="#" class="btn btn-primary">Buy</a>
                                    </div>
                                    </div>
                                </>
                            )
                        } )
                    }

                </div>

            </div>


            {/* <ul>

                {
                    data.map( ({brand, model, price}) => {
                       
                        return (
                            <>
                                <li> {brand} {model}: {price}$ </li>
                            </>
                        )
                    } )
                }
            </ul> */}
        </>
    )
}



export default Shop;