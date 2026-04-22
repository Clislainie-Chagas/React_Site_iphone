function NavBar() {

    return (

        <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-center gap-8 ">
                <a href="#Designe" className="hover:text-gray-300 uppercase">Designe</a>
                <a href="#Câmera" className="hover:text-gray-300 uppercase">Câmera</a>
                <a href="#Performance" className="hover:text-gray-300 uppercase">Performance</a>
                <a href="#Cores" className="hover:text-gray-300 uppercase">Cores</a>

                <button className="bg-blue-600 hover:bg-blue-800 px-6 py-2 rounded-full">Comprar</button>

            </div>
        </nav>

    )
}

export default NavBar
