import dogImage from '../../../public/hero-dog.webp'
import Image from 'next/image'
import catImage from "../../../public/cat-hero.png"
import { WhatsAppButton } from './whatsAppButton'

export function Hero(){

    return(
        <section className="bg-[#E84C3D] text-white relative overflow-hidden"
        data-aos="fade-down">

            <div>
                <Image
                    src={dogImage}
                    alt='Foto do cachorro'
                    fill
                    sizes='100vw'
                    priority
                    className='
                    object-cover opacity-60
                    lg:hidden'
                />
                <div className='
                absolute inset-0 bg-black opacity-15
                md:hidden'>

                </div>
            </div>

            <div className="
            container mx-auto pt-16 pb-16 px-4 relative
            md:pb-0">
                <article className="
                grid grid-cols-1 
                lg:grid-cols-2 
                gap-8">
                    <div className='space-y-6'>
                        <h1 className="text-3xl 
                        md:text-4xl 
                        lg:text-5xl 
                        font-bold leading-10">
                            Seu pet merece cuidado, carinho e atenção especial
                        </h1>
                        <p className="lg:text-lg">
                            Oferecemos os melhores serviços para garantir o bem-estar e a felicidade do seu amigo de quatro patas.
                        </p>
                      
                        <WhatsAppButton/>

                        <div className="mt-8">
                            <p className="text-sm mb-4">
                                <b className="bg-black text-white px-2 py-1 rounded-md">5%</b> de desconto na primeira compra
                            </p>
                            <div className='flex mt-4'>
                                <div className='
                                w-32 hidden
                                lg:block'>
                                    <Image
                                        src={catImage}
                                        alt='Foto do gato'
                                        quality={100}
                                        className='object-fill'
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="
                    hidden
                    md:block h-full relative">
                        <Image
                            src={dogImage}
                            alt='Foto do dog'
                            className='object-contain'
                            fill
                            sizes='(max-width: 768px) 0px, 50vw'
                            quality={100}
                            priority
                        />
                    </div>
                </article>
            </div>
        </section>
    )
}