let cartmodal = document.getElementById('cartmodal')
let productlist = document.getElementById('productlist')
let cartcount = document.getElementById('cartcount')
let cartlist = document.getElementById('cartlist')
let wishlistmodal = document.getElementById('wishlistmodal')
let wishlistcount = document.getElementById('wishlistcount')
let wishlistlist = document.getElementById('wishlistlist')
let SEBET = []
let SEBET2 = []
function opencart() {
    cartmodal.style.display === 'none' ? cartmodal.style.display = 'flex' : cartmodal.style.display = 'none'
}
function openwishlist() {
    wishlistmodal.style.display === 'none' ? wishlistmodal.style.display = 'flex' : wishlistmodal.style.display = 'none'
}

class Product {
    constructor(id, title, price, category, img) {
        this.id = id
        this.title = title
        this.price = price
        this.category = category
        this.img = img
    }
    show() {
        return `                    <li class="flex flex-col hover:shadow-md transition-all">
                        <div class="w-full bg-gray-50">
                            <a href="#"
                                class="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                                <img src="${this.img}" alt="fashion product 1"
                                    class="w-full object-contain aspect-square" />
                            </a>
                        </div>

                        <div class="p-2 flex-1 flex flex-col">
                            <div class="flex-1">
                                <div class="w-full">
                                    <h3 class="text-base font-semibold text-slate-900 truncate">
                                        ${this.title}</h3>
                                    <p class="text-sm mt-1 text-slate-600 truncate">${this.category}
                                    </p>
                                </div>
                                <div class="flex items-center flex-wrap justify-between gap-2 mt-3">
                                    <div class="flex gap-2">
                                        <p class="text-base font-bold text-slate-900">${this.price}</p>
                                     
                                    </div>
                                    <div class="flex justify-center gap-2" role="img"
                                        aria-label="Rated 4 out of 5 stars">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="size-3.5 fill-[#ffc107]"
                                            viewBox="0 0 24 24" aria-hidden="true">
                                            <path
                                                d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                                                data-original="#ffc107" />
                                        </svg>
                                        <svg xmlns="http://www.w3.org/2000/svg" class="size-3.5 fill-[#ffc107]"
                                            viewBox="0 0 24 24" aria-hidden="true">
                                            <path
                                                d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                                                data-original="#ffc107" />
                                        </svg>
                                        <svg xmlns="http://www.w3.org/2000/svg" class="size-3.5 fill-[#ffc107]"
                                            viewBox="0 0 24 24" aria-hidden="true">
                                            <path
                                                d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                                                data-original="#ffc107" />
                                        </svg>
                                        <svg xmlns="http://www.w3.org/2000/svg" class="size-3.5 fill-[#ffc107]"
                                            viewBox="0 0 24 24" aria-hidden="true">
                                            <path
                                                d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                                                data-original="#ffc107" />
                                        </svg>
                                        <svg xmlns="http://www.w3.org/2000/svg" class="size-3.5 fill-[#CED5D8]"
                                            viewBox="0 0 24 24" aria-hidden="true">
                                            <path
                                                d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                                                data-original="#ffc107" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                            <div class="flex items-center gap-3 mt-4">
                                <button onclick="addcart(${this.id})" type="button"
                                    class="w-full cursor-pointer text-sm px-3.5 py-2 font-semibold rounded-md bg-blue-600 hover:bg-blue-700 text-white border border-blue-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">Add
                                    to cart</button>
                                <button onclick="addwishlist(${this.id})" type="button" aria-label="Add to wishlist"
                                    class="border border-slate-300 hover:bg-gray-50 w-12 h-9 flex items-center justify-center rounded-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                                    title="Wishlist">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="size-4 fill-pink-700"
                                        viewBox="0 0 64 64" aria-hidden="true">
                                        <path
                                            d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                                            data-original="#000000" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </li>`
    }
}

function addcart(id) {
    SEBET.push(id)
    showBasket()
    cartcount.innerHTML = SEBET.length
}
function addwishlist(id) {
    SEBET2.push(id)
    showBasket2()
    wishlistcount.innerHTML = SEBET2.length
}

function showBasket() {
    console.log(SEBET);
    cartlist.innerHTML = SEBET.map((item, i) => {
        let product = AllProduct.find(p => p.id === item)
        return `<li class="flex gap-4 bg-white px-4 py-6 rounded-md border border-slate-300">
                            <div class="flex gap-6 sm:gap-4 max-sm:flex-col">
                                <div class="w-24 h-24 max-sm:w-24 max-sm:h-24 shrink-0">
                                    <img src='${product.img}'
                                        class="w-full h-full object-contain" alt="stylish golden watch" />
                                </div>
                                <div class="flex flex-col gap-4">
                                    <div>
                                        <h3 class="text-base font-semibold text-slate-900">${product.title}</h3>
                                        <p class="text-[13px] text-slate-600 mt-2 flex items-center gap-2">
                                            Kategoriya: <span class="font-medium">${product.category}</span></p>
                                    </div>
                                    <div class="mt-auto">
                                        <p class="text-sm font-semibold text-slate-900">${product.price}$</p>
                                    </div>
                                </div>
                            </div>

                            <div class="ml-auto flex flex-col">
                                <!-- action buttons -->
                                <div class="flex items-start gap-4 justify-end">
                                    <button type="button" aria-label="add to wishlist Stylish Golden Watch"
                                        class="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded">
                                        <svg xmlns="http://www.w3.org/2000/svg"
                                            class="size-4 h-4 fill-slate-400 hover:fill-pink-600 inline-block"
                                            viewBox="0 0 64 64" aria-hidden="true">
                                            <path
                                                d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                                                data-original="#000000"></path>
                                        </svg>
                                    </button>

                                    <button type="button" aria-label="Remove Stylish Golden Watch from cart"
                                        class="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded">
                                        <svg xmlns="http://www.w3.org/2000/svg"
                                            class="size-4 fill-slate-400 hover:fill-red-600 inline-block"
                                            viewBox="0 0 24 24" aria-hidden="true">
                                            <path
                                                d="M19 7a1 1 0 0 0-1 1v11.191A1.92 1.92 0 0 1 15.99 21H8.01A1.92 1.92 0 0 1 6 19.191V8a1 1 0 0 0-2 0v11.191A3.918 3.918 0 0 0 8.01 23h7.98A3.918 3.918 0 0 0 20 19.191V8a1 1 0 0 0-1-1Zm1-3h-4V2a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2ZM10 4V3h4v1Z"
                                                data-original="#000000"></path>
                                            <path
                                                d="M11 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Zm4 0v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Z"
                                                data-original="#000000"></path>
                                        </svg>
                                    </button>
                                </div>

                                <!-- Quantity Selector -->
                                <div
                                    class="flex items-center mt-auto px-2.5 py-1.5 border border-slate-300 text-slate-900 font-medium text-xs rounded-md">
                                    <button type="button" aria-label="Decrease quantity"
                                        class="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="w-2.5 fill-current"
                                            viewBox="0 0 124 124">
                                            <path
                                                d="M112 50H12C5.4 50 0 55.4 0 62s5.4 12 12 12h100c6.6 0 12-5.4 12-12s-5.4-12-12-12z"
                                                data-original="#000000"></path>
                                        </svg>
                                    </button>
                                    <span class="mx-3">2</span>
                                    <button type="button" aria-label="Increase quantity"
                                        class="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="w-2.5 fill-current"
                                            viewBox="0 0 42 42">
                                            <path
                                                d="M37.059 16H26V4.941C26 2.224 23.718 0 21 0s-5 2.224-5 4.941V16H4.941C2.224 16 0 18.282 0 21s2.224 5 4.941 5H16v11.059C16 39.776 18.282 42 21 42s5-2.224 5-4.941V26h11.059C39.776 26 42 23.718 42 21s-2.224-5-4.941-5z"
                                                data-original="#000000"></path>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </li>`
    }).join('')

}
function showBasket2() {
    console.log(SEBET2);
    wishlistlist.innerHTML = SEBET2.map((item, i) => {
        let product = AllProduct.find(p => p.id === item)
        return `<li class="flex gap-4 bg-white px-4 py-6 rounded-md border border-slate-300">
                            <div class="flex gap-6 sm:gap-4 max-sm:flex-col">
                                <div class="w-24 h-24 max-sm:w-24 max-sm:h-24 shrink-0">
                                    <img src='${product.img}'
                                        class="w-full h-full object-contain" alt="stylish golden watch" />
                                </div>
                                <div class="flex flex-col gap-4">
                                    <div>
                                        <h3 class="text-base font-semibold text-slate-900">${product.title}</h3>
                                        <p class="text-[13px] text-slate-600 mt-2 flex items-center gap-2">
                                            Kategoriya: <span class="font-medium">${product.category}</span></p>
                                    </div>
                                    <div class="mt-auto">
                                        <p class="text-sm font-semibold text-slate-900">${product.price}$</p>
                                    </div>
                                </div>
                            </div>

                            <div class="ml-auto flex flex-col">
                                <!-- action buttons -->
                                <div class="flex items-start gap-4 justify-end">
                                    <button type="button" aria-label="add to wishlist Stylish Golden Watch"
                                        class="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded">
                                        <svg xmlns="http://www.w3.org/2000/svg"
                                            class="size-4 h-4 fill-slate-400 hover:fill-pink-600 inline-block"
                                            viewBox="0 0 64 64" aria-hidden="true">
                                            <path
                                                d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                                                data-original="#000000"></path>
                                        </svg>
                                    </button>

                                    <button type="button" aria-label="Remove Stylish Golden Watch from cart"
                                        class="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded">
                                        <svg xmlns="http://www.w3.org/2000/svg"
                                            class="size-4 fill-slate-400 hover:fill-red-600 inline-block"
                                            viewBox="0 0 24 24" aria-hidden="true">
                                            <path
                                                d="M19 7a1 1 0 0 0-1 1v11.191A1.92 1.92 0 0 1 15.99 21H8.01A1.92 1.92 0 0 1 6 19.191V8a1 1 0 0 0-2 0v11.191A3.918 3.918 0 0 0 8.01 23h7.98A3.918 3.918 0 0 0 20 19.191V8a1 1 0 0 0-1-1Zm1-3h-4V2a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2ZM10 4V3h4v1Z"
                                                data-original="#000000"></path>
                                            <path
                                                d="M11 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Zm4 0v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Z"
                                                data-original="#000000"></path>
                                        </svg>
                                    </button>
                                </div>

                                <!-- Quantity Selector -->
                                <div
                                    class="flex items-center mt-auto px-2.5 py-1.5 border border-slate-300 text-slate-900 font-medium text-xs rounded-md">
                                    <button type="button" aria-label="Decrease quantity"
                                        class="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="w-2.5 fill-current"
                                            viewBox="0 0 124 124">
                                            <path
                                                d="M112 50H12C5.4 50 0 55.4 0 62s5.4 12 12 12h100c6.6 0 12-5.4 12-12s-5.4-12-12-12z"
                                                data-original="#000000"></path>
                                        </svg>
                                    </button>
                                    <span class="mx-3">2</span>
                                    <button type="button" aria-label="Increase quantity"
                                        class="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="w-2.5 fill-current"
                                            viewBox="0 0 42 42">
                                            <path
                                                d="M37.059 16H26V4.941C26 2.224 23.718 0 21 0s-5 2.224-5 4.941V16H4.941C2.224 16 0 18.282 0 21s2.224 5 4.941 5H16v11.059C16 39.776 18.282 42 21 42s5-2.224 5-4.941V26h11.059C39.776 26 42 23.718 42 21s-2.224-5-4.941-5z"
                                                data-original="#000000"></path>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </li>`
    }).join('')

}


let AllProduct = [
    new Product(
        1,
        "iPhone15Pro",
        1200,
        "Elektronika",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuy5X1TPQXIpLT0GL5SKrYJyfbAqLWLc9gdA&s"
    ),
    new Product(
        2,
        "MacBook Air M2",
        1100,
        "Elektronika",
        "https://m.media-amazon.com/images/I/71f5Eu5lJSL._AC_SL1500_.jpg"
    ),
    new Product(
        3,
        "Sony WH-1000XM5",
        350,
        "Elektronika",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRj945lSho7ftDW1ChmWMwPOVTaBVLRjjqNNQ&s"
    ),
    new Product(
        4,
        "Samsung Galaxy S24 Ultra",
        1300,
        "Elektronika",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWX6hAGK6K6h71L6ceRyanaNzB64Wy6uo24LA&s"
    ),
    new Product(
        5,
        "PlayStation 5",
        500,
        "Elektronika",
        "https://storage.irshad.az/products/resized/zmxX8pXq8PansiMuKCX3D87sKTILnx7Q9YdL7l14.png"
    ),
    new Product(
        6,
        "Nintendo Switch OLED",
        350,
        "Elektronika",
        "https://strgimgr.b-cdn.net/sized/840/426066-dec14b457566f31d136142e9a6daab47.jpg?width=384&height=384&quality=90"
    ),
    new Product(
        7,
        "Dell XPS 13",
        950,
        "Elektronika",
        "https://compstore.az/uploads/2021/10/dell_xps_13_9305_1.webp"
    ),
    new Product(
        8,
        "iPad Pro M2",
        850,
        "Elektronika",
        "https://bystore.az/public/uploads/images/12-11-2022/636f97540f5b8.png"
    ),
    new Product(
        9,
        "GoPro HERO12",
        400,
        "Elektronika",
        "https://strgimgr.b-cdn.net/sized/840/954498-6b6b9a6dd202ccbf3e98bc0c9ff0426d.jpg?width=384&height=384&quality=90"
    ),
    new Product(
        10,
        "Logitech MX Master 3S",
        100,
        "Elektronika",
        "https://m.media-amazon.com/images/I/61ni3t1ryQL._AC_SL1500_.jpg"
    )
];

for (let i = 0; i <= AllProduct.length; i++) {
    productlist.innerHTML += AllProduct[i].show()
}