import { useAuthStore } from '../../store/authStore';
import BadgeTag from '../../components/BadgeTag';
import { useGetTags } from '../../hooks/useArticles'
import FeedGlobal from './components/FeedGlobal';
import YourFeed from './components/YourFeed';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/Button';
import CardMessage from '../../components/CardMessage';

export default function Home() {

    const token = useAuthStore((state) => state.token);
    const [tab, setTab] = useState<'global' | 'feed' | 'tag'>('global');
    const [selectedTag, setSelectedTag] = useState<string | null>(null);

    const {
        data: dataTags,
        isLoading: isTagsLoading,
        isFetching: isTagsFetching,
        error: tagsError,
        refetch: refetchTags
    } = useGetTags();
    const activeTab = !token && tab === 'feed' ? 'global' : tab;

    useEffect(() => {
        if (activeTab !== tab) setTab(activeTab);
    }, [activeTab, tab]);

    function selectTag(tag: string) {
        setSelectedTag(tag);
        setTab('tag');
    }

    const activeTabId = activeTab === 'feed'
        ? 'feed-tab-personal'
        : activeTab === 'tag'
            ? 'feed-tab-tag'
            : 'feed-tab-global';
    const tabClass = (isActive: boolean) => isActive
        ? "relative px-3 py-3 font-medium text-destaque after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-destaque after:content-['']"
        : "px-3 py-3 text-texto-sec transition-colors hover:text-texto focus-visible:outline-2 focus-visible:outline-destaque";

    return (
        <main className="mx-auto w-full max-w-6xl px-5 py-8">
            <header className="flex flex-col gap-5 border-b border-linha pb-8 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                    <h1 className="font-display text-3xl md:text-4xl">
                        Artigos da comunidade
                    </h1>
                    <p className="mt-3 text-texto-sec">
                        Leia o que outros autores publicam e compartilhe seus próprios textos.
                    </p>
                </div>
                <Link
                    to="/newArticle"
                    className="w-fit rounded-4xl bg-destaque px-4 py-2 text-center font-semibold text-destaque-suave transition-colors hover:brightness-110 focus-visible:outline-2 focus-visible:outline-destaque"
                >
                    Escrever um artigo
                </Link>
            </header>

            <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_16rem]">
                <section aria-label="Artigos">
                    <div role="tablist" aria-label="Feeds de artigos" className="flex gap-2 border-b border-linha">
                        {token && (
                            <button
                                id="feed-tab-personal"
                                type="button"
                                role="tab"
                                aria-controls="article-feed-panel"
                                aria-selected={activeTab === 'feed'}
                                onClick={() => setTab('feed')}
                                className={tabClass(activeTab === 'feed')}
                            >
                                Seu feed
                            </button>
                        )}
                        <button
                            id="feed-tab-global"
                            type="button"
                            role="tab"
                            aria-controls="article-feed-panel"
                            aria-selected={activeTab === 'global'}
                            onClick={() => setTab('global')}
                            className={tabClass(activeTab === 'global')}
                        >
                            Todos os artigos
                        </button>
                        {selectedTag && (
                            <button
                                id="feed-tab-tag"
                                type="button"
                                role="tab"
                                aria-controls="article-feed-panel"
                                aria-selected={activeTab === 'tag'}
                                onClick={() => setTab('tag')}
                                className={tabClass(activeTab === 'tag')}
                            >
                                #{selectedTag}
                            </button>
                        )}
                    </div>

                    <div
                        id="article-feed-panel"
                        role="tabpanel"
                        aria-labelledby={activeTabId}
                        className="mt-4"
                    >
                        {activeTab === 'global' && <FeedGlobal key="global" />}
                        {activeTab === 'tag' && selectedTag && <FeedGlobal key={selectedTag} tag={selectedTag} />}
                        {activeTab === 'feed' && <YourFeed />}
                    </div>
                </section>

                <aside className="md:border-l md:border-linha md:pl-6">
                    <h2 className="font-display text-xl">Explorar por tema</h2>
                    <div className="mt-3 flex flex-wrap gap-2 text-texto-sec">
                        {dataTags?.tags.map((tag: string) => (
                            <BadgeTag
                                tags={tag}
                                key={tag}
                                onClick={selectTag}
                                selected={selectedTag === tag}
                            />
                        ))}
                    </div>
                    {isTagsLoading && (
                        <p role="status" className="mt-3 text-sm text-texto-sec">
                            Carregando temas...
                        </p>
                    )}
                    {tagsError && (
                        <CardMessage
                            role="alert"
                            text="Não foi possível carregar os temas."
                            textSec="Verifique sua conexão e tente novamente."
                            className="mt-3 rounded-card border-2 border-dashed border-perigo p-3"
                        >
                            <Button
                                type="button"
                                fn={() => void refetchTags()}
                                text={isTagsFetching ? "Tentando novamente..." : "Tentar novamente"}
                                className="mt-2 rounded-4xl bg-destaque p-2 font-semibold text-destaque-suave disabled:cursor-not-allowed disabled:opacity-60"
                                disabled={isTagsFetching}
                            />
                        </CardMessage>
                    )}
                    {!isTagsLoading && !tagsError && dataTags?.tags.length === 0 && (
                        <p className="mt-3 text-sm text-texto-sec">
                            Nenhum tema disponível no momento.
                        </p>
                    )}
                </aside>
            </div>
        </main>
    )
}