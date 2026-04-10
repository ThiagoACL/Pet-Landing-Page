import {WhatsappLogoIcon} from '@phosphor-icons/react/dist/ssr'

export function WhatsAppButton(){
    return (
        <a href={`https://wa.me/5511999999999?=Olá vim pelo site e gostaria de mais informações`} target='_blank'
        className="bg-green-500 px-5 py-2 rounded-md font-semibold flex items-center justify-center w-fit gap-2">
                <WhatsappLogoIcon className='w-5 h-5'/>
                Contato via WhatsApp
        </a>
    )
}