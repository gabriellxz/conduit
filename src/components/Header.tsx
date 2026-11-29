import { MdOutlineWbSunny } from "react-icons/md"
import { FaRegUserCircle } from "react-icons/fa";
import { useTheme } from "../hooks/useTheme"
import { IoMoonOutline } from "react-icons/io5";
import Button from "./Button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function Header() {

    const token = useAuthStore((state) => state.token);
    const user = useAuthStore((state) =>  state.user);
    const navigate = useNavigate();
    const location = useLocation();
    const { theme, toggle } = useTheme();
    const isDark = theme === "dark"

    return (
        <header className="text-texto sm:flex md:justify-around sm:justify-between items-center p-5 sticky top-0 w-full bg-fundo border-b-[0.5px] border-texto-sec/20 z-10">
            <Link to="/" className="text-3xl font-display">conduit<span className="text-destaque">.</span></Link>
            <div className="flex items-center gap-2 flex-wrap font-semibold">
                <Button
                    fn={() => navigate("/")}
                    className={
                        location.pathname === "/" ? "bg-destaque-suave text-destaque rounded-4xl p-2" : "text-texto p-2"
                    }
                    text="Início"
                />
                {
                    token &&
                    <Button
                        fn={() => navigate("/newArticle")}
                        className={
                            location.pathname === "/newArticle" ? "bg-destaque-suave text-destaque rounded-4xl p-2" : "text-texto p-2"
                        }
                        text="Novo artigo"
                    />
                }
                {
                    token &&
                    <Button
                        fn={() => navigate("/configs")}
                        className={
                            location.pathname === "/configs" ? "bg-destaque-suave text-destaque rounded-4xl p-2" : "text-texto p-2"
                        }
                        text="Configurações"
                    />
                }
                {
                    token &&
                    <Link to="/profile" className="flex items-center gap-2 cursor-pointer select-none">
                        {user?.image ? (
                            <img src={user.image} alt={user.username} className="w-8 h-8 rounded-full" />
                        ) : (
                            <FaRegUserCircle className="w-8 h-8" />
                        )}
                        <p>{user?.username}</p>
                    </Link>
                }
                {
                    !token &&
                    <Button
                        fn={() => navigate("/login")}
                        className={
                            location.pathname === "/login" ? "bg-destaque-suave text-destaque rounded-4xl p-2" : "text-texto p-2"
                        }
                        text="Entrar"
                    />
                }
                {
                    !token &&
                    <Button
                        fn={() => navigate("/register")}
                        className="bg-destaque text-destaque-suave rounded-4xl p-2"
                        text="Criar conta"
                    />
                }
                <button onClick={toggle}>
                    {isDark ? <MdOutlineWbSunny /> : <IoMoonOutline />}
                </button>
            </div>
        </header>
    )
}
