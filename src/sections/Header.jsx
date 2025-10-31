import {brainwave} from "../assets";


const Header = () => {
    return (
        <div className="fixed top-0 z-50 bg-[#0E0C15] backdrop-blur-sm border-b border-[#252134] lg:bg-[#0E0C15]/90 lg:backdrop-blur-sm">
            <div className="flex items-center px-5 lg:px-7.5 xl:px-10 max-lg:py-4">
                <a className="block w-[12rem] xl:mr-8" href="">
                    <img src={brainwave} alt="Brainwave" width={190} height={40}/>
                </a>

                <nav>

                </nav>
            </div>
        </div>
    )
}
export default Header
