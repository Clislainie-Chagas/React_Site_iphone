function Highlight() {
    return (

        <section className="bg-black py-20  px-6 " id="Designe">
            <div className=" max-w-7xl mx-auto">

                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold mb-4">
                        Designe Revolucionário
                    </h2>
                    <p className="text-xl text-gray-400">
                        Cada detalhe foi pensado para criar a melhor experiência
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-8 mb-16 w-full  ">

                    <div className="bg-gray-900 rounded-3xl p-8">
                        <img className="w-full rounded-2xl mb-6  " src="../../public/img/iphone-titanio.png" alt="iphone-titânio" />
                        <h3 className="font-bold mb-2 text-3xl ">Titanium Premiun</h3>
                        <p className="text-gray-300">Estrutura em titânio de grau aeroespacial. O smartphone mais forte e leve.</p>
                    </div>

                    <div className="bg-gray-900 rounded-3xl p-8">
                        <img className="w-full rounded-2xl mb-6 " src="../../public/img/3iphone.png" alt="ios 2025" />
                        <h3 className="font-bold mb-2 text-3xl ">iOS 26</h3>
                        <p className="text-gray-300">Sistema operacional mais avaçado do mundo com IA integrada</p>
                    </div>
                </div>

                <div className="bg-gray-900 rounded-3xl p-12 mb-16" id="Performance">
                    <h3 className="text-4xl  font-bold mb-6 text-gradiente">A18 Pro</h3>
                    <p className="text-gray-300 mb-6">O chip mais poderoso em um smartphone</p>
                    <img className="w-full rounded-2xl mb-4" src="../../public/img/3iphone.png" alt="chip A18" />

                    <ul className="space-y-3 text-gray-300">
                        <li className="">CPU 20% mais rápido</li>
                        <li>GPU 25% mais eficiente</li>
                        <li>Neural Enigme com 16 núcleos</li>
                        <li>Ray Tracing acelerado por hardware</li>
                    </ul>
                </div>



            </div>
            <div id="Câmera" className="text-center p-7 px-4 py-4 mb-3">
                <h3 className="text-4xl font-bold mb-10">Sistema de câmera pro avançado</h3>
                <div className="grid grid-cols-3 gap-6">
                    <div className="bg-gray-900 rounded-2xl p-8 hover:scale-105 cursor-pointer transition-all duration-300">
                        <div className="text-4xl font-bold text-blue-600 mb-4">48MP</div>
                        <h4 className="text-xl font-semibold mb-2">Principal</h4>
                        <p className="text-gray-400">Sensor quad-pixel com foco automático</p>
                    </div>
                    <div className="bg-gray-900 rounded-2xl p-8 hover:scale-105 cursor-pointer transition-all duration-300">
                        <div className="text-4xl font-bold text-orange-600 mb-4">12MP</div>
                        <h4 className="text-xl font-semibold mb-2">Ultra wide</h4>
                        <p className="text-gray-400">Campo de visão 120 com modo noturno</p>
                    </div>
                    <div className="bg-gray-900 rounded-2xl p-8 hover:scale-105 cursor-pointer transition-all duration-300">
                        <div className="text-4xl font-bold text-blue-600 mb-4">12MP</div>
                        <h4 className="text-xl font-semibold mb-2">Telefoto 5x</h4>
                        <p className="text-gray-400">Zoom óptico de 5x com estabilidade</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Highlight