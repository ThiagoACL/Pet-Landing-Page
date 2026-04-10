import Image from 'next/image'
import about1Image from "../../../public/about-1.png"
import about2Image from "../../../public/about-2.png"
import { Check, MapPin } from 'lucide-react'
import { WhatsAppButton } from './whatsAppButton'


export function About(){
    return (
        <section className="bg-[#FDF6ec] py-16">
            <div className="container px-4 mx-auto">

                <div className="
                    grid grid-cols-1
                    lg:grid-cols-2 
                    gap-12 items-center"
                    data-aos="zoom-in">

                    <div className='relative'>
                        <div className='relative w-full h-[400px] rounded-3xl overflow-hidden'>
                            <Image
                                src={about1Image}
                                alt='Foto do Cachorro'
                                fill
                                quality={100}
                                priority
                                className='object-cover hover:scale-110 duration-300'
                            />
                        </div>

                        <div className='absolute w-40 h-40 right-4 -bottom-8 rounded-lg border-4 overflow-hidden border-white '>
                            <Image
                                src={about2Image}
                                alt='Foto do Gato'
                                fill
                                quality={100}
                                priority
                                className='object-cover'
                            />
                        </div>
                    </div>

                    <div className='space-y-6 mt-10'>
                        <h2 className='text-4xl font-bold'>Sobre</h2>
                        <p>
                            Until one has loved an animal, a part of one's soul remains unawakened. We believe in it and we believe in easy access to things that are good for our mind, body and spirit. With a cleve offering, superb suport and a secure checkout you're in good hands.
                        </p>
                        <ul className='space-y-4'>
                            <li className='flex items-center gap-2'>
                                <Check className='text-red-500'/>
                                Aberto desde 2006.
                            </li>
                            <li className='flex items-center gap-2'>
                                <Check className='text-red-500'/>
                                Equipe com mais de 10 veterinários.
                            </li>
                            <li className='flex items-center gap-2'>
                                <Check className='text-red-500'/>
                                Qualidade é nossa prioridade.
                            </li>
                        </ul>

                        <div className="flex gap-2">

                            <WhatsAppButton/>
                            <a href="#"
                            className="flex items-center justify-center w-fit gap-2 px-4 py-2 rounded-md">
                                <MapPin className="w-5 h-5 text-black"/>
                                Endereço da Loja
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}