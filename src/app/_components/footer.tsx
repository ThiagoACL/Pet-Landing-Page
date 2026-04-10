import Image from "next/image"
import royal from "../../../public/royal.png"
import golden from "../../../public/golden.png"
import primier from "../../../public/primier.png"
import natural from "../../../public/natural.png"
import whiskas from "../../../public/whiskas.png"
import { InstagramLogoIcon,FacebookLogoIcon } from "@phosphor-icons/react/dist/ssr"
import { WhatsAppButton } from "./whatsAppButton"


const brands = [
    {name: "Royal Canin", logo:royal},
    {name: "Golden", logo:golden},
    {name: "Primier", logo:primier},
    {name: "Fórmula Natural", logo:natural},
    {name: "Whiskas", logo:whiskas},
    {name: "Golden2", logo:golden}
]



export function Footer(){
    return (
        <section className="bg-[#E84C3D] py-16 text-white">
            <div className="container mx-auto px-4">
                <div className="border-b border-white/20 pb-8">
                   <h4 className="text-3xl font-semibold mb-8 text-center">Marcas Parceiras</h4> 

                   <div className="
                        grid grid-cols-2
                        lg:grid-cols-6
                        gap-8">
                    {brands.map((marca, index) =>(
                        <div key={index} className="bg-white p-4 rounded-lg fle items-center justify-center">
                            <Image
                                src={marca.logo}
                                alt={marca.name}
                                width={100}
                                height={50}
                                quality={100}
                                style={{
                                    width: "auto",
                                    height: "auto"
                                }}
                                className="object-contain"
                            />
                        </div>
                    ))}
                   </div>
                </div>
                <footer className="
                grid grid-cols-1
                md:grid-cols-2
                lg:grid-cols-3
                gap-8 mb-12 mt-5">
                    <div>
                        <h3 className="text-2xl font-semibold mb-2">Pet Shop Dev</h3>
                        <p>Cuidando do seu melhor amigo com amor e dedicação</p>
                        <WhatsAppButton/>
                    </div>

                    <div>
                        <h3 className="text-2xl font-semibold mb-2">Contatos</h3>
                        <p>Email: teste@teste.com</p>
                        <p>Telefone: (XX) 99999-9999</p>
                        <p>Rua X, centro, São Paulo | SP</p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-semibold mb-2">Redes Sociais</h3>
                        <div className="flex gap-1">
                            <a href="#">
                                <InstagramLogoIcon 
                                className="h8 w-8"/>
                            </a>
                            <a href="#">
                                <FacebookLogoIcon 
                                className="h8 w-8"/>
                            </a>
                        </div>
                    </div>
                </footer>
            </div>
        
        </section>
    )
}