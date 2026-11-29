import { useAuthStore } from '../../store/authStore';
import BadgeTag from '../../components/BadgeTag';
import Button from '../../components/Button';
import { useGetTags } from '../../hooks/useArticles'
import FeedGlobal from './components/FeedGlobal';
import YourFeed from './components/YourFeed';
import { useState } from 'react';

export default function Home() {

    const token = useAuthStore((state) => state.token);
    const [tab, setTab] = useState<'global' | 'feed'>('global');

    const { data: dataTags } = useGetTags();

    return (
        <div className='xl:flex xl:justify-center'>
            <div>
                <div className="bg-linear-to-br from-destaque-suave to-transparent to-30% text-texto rounded-4xl p-5">
                    <h1 className="font-display text-3xl">
                        Ideias que merecem tempo de leitura.
                    </h1>
                    <p className="mt-5 text-xl text-texto-sec">
                        Conduit é um espaço para escrever com calma e ler sem ruído. Explore os artigos ou crie uma conta para publicar.
                    </p>
                    <Button text='Começar a escrever' className="bg-destaque text-destaque-suave rounded-4xl p-2 font-semibold mt-5" />
                </div>
                <div className="mt-12 md:flex md:gap-12 ">
                    <div className='w-full'>
                        <div className='flex border-b-[0.5px] border-texto-sec/20 gap-3'>
                            {
                                token &&
                                <button
                                    onClick={() => setTab('feed')}
                                    className={tab === 'feed' ? "relative px-4 py-3 text-destaque after:absolute after:inset-x-0 after:-bottom-px after:h-1 after:rounded-sm after:bg-destaque after:content-['']" : "text-texto-sec px-4 py-3"}
                                >
                                    Seu Feed
                                </button>
                            }
                            <button
                                onClick={() => setTab('global')}
                                className={tab === 'global' ? "relative px-4 py-3 text-destaque after:absolute after:inset-x-0 after:-bottom-px after:h-1 after:rounded-sm after:bg-destaque after:content-['']" : "text-texto-sec px-4 py-3"}
                            >
                                Global
                            </button>
                        </div>

                        {/*FEED GLOBAL*/}
                        {
                            tab === 'global' &&
                            <div className="mt-4">
                                <FeedGlobal />
                            </div>
                        }

                        {/*YOUR FEED*/}
                        {
                            token &&
                            tab === 'feed' &&
                            <div className="mt-4">
                                <YourFeed />
                            </div>
                        }
                    </div>

                    <div className='md:max-w-65 w-full'>
                        <h1 className="font-display text-xl">Tags populares</h1>

                        <div className='text-texto-sec flex gap-2 flex-wrap mt-3'>
                            {dataTags?.tags?.map((tag: string, index: number) => (
                                <BadgeTag tags={tag} key={index} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}