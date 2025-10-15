import Link from 'next/link'
import Image from 'next/image'

const members = [
    {
        name: 'Liam Brown',
        role: 'Endodoncista',
        avatar: '/images/doc_1.jpg',
        link: '#',
    },
    {
        name: 'Elijah Jones',
        role: 'Odontopediatra',
        avatar: '/images/doc_2.jpg',
        link: '#',
    },
    {
        name: 'Isabella Garcia',
        role: 'Ortodoncista',
        avatar: '/images/doc_3.jpg',
        link: '#',
    },
    {
        name: 'Laura Lee',
        role: 'Periodoncista',
        avatar: '/images/doc_4.jpg',
        link: '#',
    },
    {
        name: 'Erik Williams',
        role: 'Protodoncista',
        avatar: '/images/doc_5.jpg',
        link: '#',
    },
    {
        name: 'Olivia Miller',
        role: 'Maxilofacial',
        avatar: '/images/doc_6.jpg',
        link: '#',
    },
     {
        name: 'Olivia Miller',
        role: 'Estetica Dental',
        avatar: '/images/doc_7.jpg',
        link: '#',
    },
]

export default function TeamSection() {
    return (
        <section className="bg-gray-50 py-16 md:py-32 dark:bg-transparent">
            <div className="mx-auto max-w-5xl border-t px-6">
                <span className="text-caption -ml-6 -mt-3.5 block w-max bg-gray-50 px-6 dark:bg-amber-400">Equipo</span>
                <div className="mt-12 gap-4 sm:grid sm:grid-cols-2 md:mt-24">
                    <div className="sm:w-2/5">
                        <h2 className="text-3xl font-bold sm:text-4xl">Nosotros</h2>
                    </div>
                    <div className="mt-6 sm:mt-0">
                        <p>Nuestro Personal Docente está altamente calificado y comprometido con la excelencia en la enseñanza de odontología y salud oral. </p>
                    </div>
                </div>
                <div className="mt-12 md:mt-24">
                    <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                        {members.map((member, index) => (
                            <div 
                                key={index} 
                                tabIndex={0}
                                className="group touch-manipulation focus:outline-none cursor-pointer"
                                style={{ WebkitTouchCallout: 'none', WebkitUserSelect: 'none' }}
                            >
                                <Image
                                    className="h-96 w-full rounded-md object-cover object-top grayscale transition-all duration-500 hover:grayscale-0 group-hover:h-[22.5rem] group-hover:rounded-xl group-focus:grayscale-0 group-focus:h-[22.5rem] group-focus:rounded-xl"
                                    src={member.avatar}
                                    alt="team member"
                                    width={826}
                                    height={1239}
                                />
                                <div className="px-2 pt-2 sm:pb-0 sm:pt-4">
                                    <div className="flex justify-between">
                                        <h3 className="text-base font-medium transition-all duration-500 group-hover:tracking-wider group-focus:tracking-wider">{member.name}</h3>
                                        <span className="text-xs">_0{index + 1}</span>
                                    </div>
                                    <div className="mt-1 flex items-center justify-between">
                                        <span className="text-muted-foreground inline-block translate-y-6 text-sm opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100">{member.role}</span>
                                        <Link
                                            href={member.link}
                                            className="group-hover:text-primary-600 dark:group-hover:text-primary-400 group-focus:text-primary-600 dark:group-focus:text-primary-400 inline-block translate-y-8 text-sm tracking-wide opacity-0 transition-all duration-500 hover:underline group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100">
                                            {' '}
                                            Linktree
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
