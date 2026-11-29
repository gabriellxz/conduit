import { useState } from "react";
import Button from "../../components/Button";
import { useAuthStore } from "../../store/authStore"
import ArticlesList from "./components/ArticlesList";
import FavoritedList from "./components/FavoritedList";
import { useNavigate } from "react-router-dom";
import { FaRegUserCircle } from "react-icons/fa";

export default function Profile() {

    const navigate = useNavigate();
    const user = useAuthStore((state) => state.user);
    const [tab, setTab] = useState<'article' | 'favorited'>('article');

    return (
        <div className='xl:flex xl:justify-center'>
            <div className="w-full xl:max-w-5xl">
                <div className="flex items-center gap-5">
                    <div>
                        {
                            user?.image ? (
                                <img src={user?.image ?? undefined} alt={user?.username} className="w-20 h-20 rounded-full" />
                            ) : (
                                <FaRegUserCircle className="w-20 h-20" />
                            )
                        }
                    </div>
                    <div className="flex flex-col gap-2">
                        <h1 className="font-display text-3xl">{user?.username}</h1>
                        <p className="text-texto-sec">{user?.bio}</p>
                        <Button
                            fn={() => navigate("/configs")}
                            text="Editar perfil"
                            className="text-destaque rounded-4xl p-1 border border-destaque"
                        />
                    </div>
                </div>

                <div className='w-full'>
                    <div className='flex border-b-[0.5px] border-texto-sec/20 gap-3'>
                        <button
                            onClick={() => setTab('article')}
                            className={tab === 'article' ? "relative px-4 py-3 text-destaque after:absolute after:inset-x-0 after:-bottom-px after:h-1 after:rounded-sm after:bg-destaque after:content-['']" : "text-texto-sec px-4 py-3"}
                        >
                            Artigos
                        </button>
                        <button
                            onClick={() => setTab('favorited')}
                            className={tab === 'favorited' ? "relative px-4 py-3 text-destaque after:absolute after:inset-x-0 after:-bottom-px after:h-1 after:rounded-sm after:bg-destaque after:content-['']" : "text-texto-sec px-4 py-3"}
                        >
                            Favoritos
                        </button>
                    </div>
                </div>

                {
                    tab === "article" &&
                    <div className="mt-4">
                        <ArticlesList />
                    </div>
                }

                {
                    tab === "favorited" &&
                    <div className="mt-4">
                        <FavoritedList />
                    </div>
                }
            </div>
        </div>
    )
}