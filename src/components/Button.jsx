import ButtonSvg from "../assets/svg/ButtonSvg";
import clsx from "clsx";

const Button = ({children, href, onClick, px, white}) => {

    const renderButton = () => (
        <button className={clsx("font-code text-xs font-bold uppercase tracking-wider relative inline-flex items-center justify-center h-11 transition-colors hover:text-[#AC6AFF]",
                                px || "px-7", white ? "text-[#0E0C15]" : "text-[#FFFFFF]")} onClick={onClick}>
            <span className="relative z-10">
                {children}
            </span>
            {ButtonSvg(white)}
        </button>
    );

    const renderLink = () => (
        <a href={href} className={clsx("font-code text-xs font-bold uppercase tracking-wider relative inline-flex items-center justify-center h-11 transition-colors hover:text-[#AC6AFF]",
            px || "px-7", white ? "text-[#0E0C15]" : "text-[#FFFFFF]")}>
            <span className="relative z-10">{children}</span>
            {ButtonSvg(white)}
        </a>
    );

    return href ? renderLink() : renderButton();

}
export default Button
