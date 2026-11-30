import { useState } from "react";
import Button from "../../components/Button";
import { useAuthStore } from "../../store/authStore"
import ArticlesList from "./components/ArticlesList";
import FavoritedList from "./components/FavoritedList";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { FaRegUserCircle } from "react-icons/fa";
import { useGetProfile, useGetPublicProfile, useToggleFollowProfile } from "../../hooks/useUsers";
import CardMessage from "../../components/CardMessage";

export default function Profile() {

    const navigate = useNavigate();
    const location = useLocation();
    const storedUser = useAuthStore((state) => state.user);
    const token = useAuthStore((state) => state.token);
    const { username } = useParams();
    const currentProfileQuery = useGetProfile();
    const publicProfileQuery = useGetPublicProfile(username ?? "");
    const currentUser = currentProfileQuery.data ?? storedUser;
    const profile = username ? publicProfileQuery.data : currentUser;
    const isLoading = username
        ? publicProfileQuery.isLoading
        : currentProfileQuery.isLoading && !storedUser;
    const error = username
        ? publicProfileQuery.error
        : currentProfileQuery.error && !storedUser
            ? currentProfileQuery.error
            : null;
    const isFetching = username ? publicProfileQuery.isFetching : currentProfileQuery.isFetching;
    const { mutation: followMutation } = useToggleFollowProfile();
    const [tab, setTab] = useState<'article' | 'favorited'>('article');

    function retryProfile() {
        if (username) {
            void publicProfileQuery.refetch();
        } else {
            void currentProfileQuery.refetch();
        }
    }

    if (isLoading) {
        return <p role="status" className="text-center text-texto-sec">Carregando perfil...</p>;
    }

    if (error || !profile) {
        return (
            <CardMessage
                text={username ? "Não foi possível carregar este perfil." : "Não foi possível carregar seu perfil."}
                className="flex justify-center border-2 border-dashed border-line border-perigo p-4 rounded-card"
            >
                {error && (
                    <Button
                        fn={retryProfile}
                        text={isFetching ? "Tentando novamente..." : "Tentar novamente"}
                        className="bg-destaque text-destaque-suave rounded-4xl p-2 font-semibold mt-5 disabled:cursor-not-allowed disabled:opacity-60"
                        disabled={isFetching}
                    />
                )}
            </CardMessage>
        );
    }

    const profileUsername = profile.username;
    const isOwnProfile = currentUser?.username === profileUsername;
    const isFollowing = "following" in profile && profile.following;
    const isFollowPending = followMutation.isPending && followMutation.variables?.username === profileUsername;

    function toggleFollow() {
        if (!token) {
            navigate("/login", { state: { from: location } });
            return;
        }

        followMutation.mutate({
            username: profileUsername,
            following: !isFollowing
        });
    }

    return (
        <div className='xl:flex xl:justify-center'>
            <div className="w-full min-w-0 xl:max-w-5xl">
                <div className="sm:flex sm:items-center gap-5">
                    <div>
                        {
                            profile.image ? (
                                <img src={profile.image} alt={profile.username} className="w-20 h-20 rounded-full" />
                            ) : (
                                <FaRegUserCircle className="w-20 h-20" />
                            )
                        }
                    </div>
                    <div className="flex flex-col gap-2">
                        <h1 className="font-display text-3xl">{profile.username}</h1>
                        {profile.bio && <p className="text-texto-sec">{profile.bio}</p>}
                        {isOwnProfile && (
                            <Button
                                fn={() => navigate("/configs")}
                                text="Editar perfil"
                                className="text-destaque rounded-4xl p-1 border border-destaque"
                            />
                        )}
                        {!isOwnProfile && (
                            <Button
                                type="button"
                                fn={toggleFollow}
                                text={isFollowPending
                                    ? (followMutation.variables?.following ? "Seguindo..." : "Deixando de seguir...")
                                    : isFollowing ? "Deixar de seguir" : "Seguir"}
                                className={`self-start rounded-4xl border px-3 py-1 font-semibold disabled:cursor-not-allowed disabled:opacity-60 ${isFollowing ? "border-texto-sec text-texto-sec" : "border-destaque text-destaque"}`}
                                disabled={followMutation.isPending}
                            />
                        )}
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
                        <ArticlesList key={profile.username} username={profile.username} />
                    </div>
                }

                {
                    tab === "favorited" &&
                    <div className="mt-4">
                        <FavoritedList key={profile.username} username={profile.username} />
                    </div>
                }
            </div>
        </div>
    )
}