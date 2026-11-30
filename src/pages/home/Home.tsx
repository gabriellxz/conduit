import { useAuthStore } from '../../store/authStore';
import BadgeTag from '../../components/BadgeTag';
import Button from '../../components/Button';
import { useGetTags } from '../../hooks/useArticles'
import FeedGlobal from './components/FeedGlobal';
import YourFeed from './components/YourFeed';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {

    const navigate = useNavigate();
    const token = useAuthStore((state) => state.token);
    const [tab, setTab] = useState<'global' | 'feed' | 'tag'>('global');
    const [selectedTag, setSelectedTag] = useState<string | null>(null);

    const { data: dataTags } = useGetTags();

    function selectTag(tag: string) {
        setSelectedTag(tag);
        setTab('tag');
    }

    const tabClass = (isActive: boolean) => isActive
        ? "relative px-4 py-3 text-destaque after:absolute after:inset-x-0 after:-bottom-px after:h-1 after:rounded-sm after:bg-destaque after:content-['']"
        : "px-4 py-3 text-texto-sec";

    return (
        <div className='xl:flex xl:justify-center'>
            <div>
                <div className="bg-linear-to-br from-destaque-suave to-transparent to-30% text-texto rounded-card p-5">
                    <h1 className="font-display text-3xl">
                        Ideias que merecem tempo de leitura.
                    </h1>
                    <p className="mt-5 text-xl text-texto-sec">
                        Conduit é um espaço para escrever com calma e ler sem ruído. Explore os artigos ou crie uma conta para publicar.
                    </p>
                    <Button fn={() => navigate("/newArticle")} text='Começar a escrever' className="bg-destaque text-destaque-suave rounded-4xl p-2 font-semibold mt-5" />
                </div>
                <div className="mt-12 md:flex md:gap-12 ">
                    <div className='w-full'>
                        <div role="tablist" aria-label="Feeds de artigos" className='flex border-b-[0.5px] border-texto-sec/20 gap-3'>
                            {
                                token &&
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={tab === 'feed'}
                                    onClick={() => setTab('feed')}
                                    className={tabClass(tab === 'feed')}
                                >
                                    Seu Feed
                                </button>
                            }
                            <button
                                type="button"
                                role="tab"
                                aria-selected={tab === 'global'}
                                onClick={() => setTab('global')}
                                className={tabClass(tab === 'global')}
                            >
                                Global
                            </button>
                            {selectedTag && (
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={tab === 'tag'}
                                    onClick={() => setTab('tag')}
                                    className={tabClass(tab === 'tag')}
                                >
                                    #{selectedTag}
                                </button>
                            )}
                        </div>

                        {/*FEED GLOBAL*/}
                        {
                            tab === 'global' &&
                            <div className="mt-4">
                                <FeedGlobal key="global" />
                            </div>
                        }
                        {
                            tab === 'tag' && selectedTag &&
                            <div className="mt-4">
                                <FeedGlobal key={selectedTag} tag={selectedTag} />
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

                    <div className='w-full md:max-w-64'>
                        <h1 className="font-display text-xl">Tags populares</h1>

                        <div className='text-texto-sec flex gap-2 flex-wrap mt-3'>
                            {dataTags?.tags?.map((tag: string, index: number) => (
                                <BadgeTag
                                    tags={tag}
                                    key={index}
                                    onClick={selectTag}
                                    selected={selectedTag === tag}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}