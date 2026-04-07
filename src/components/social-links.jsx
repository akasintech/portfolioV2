import { TbBrandGithub, TbBrandInstagram, TbBrandLinkedin, TbBrandTwitter } from "react-icons/tb";
import Toggle from "./ui/toggle";
import { Link, useLocation } from 'react-router-dom';
import { HrLeftLine } from "./hr-line";

export default function SocialLinks() {
    const { pathname } = useLocation();
    console.log(pathname)
    return (
        <div style={{ padding: '5px 20px' }} className="w-full bg-linear-to-b z-1000 backdrop:blur-md from-transparent to-background sticky px-4 bottom-0">
            <div className="gap-10 flex items-center justify-end h-18 w-full backdrop:blur-md" style={{ marginBottom: '-15px' }}>
                <div className="flex items-center justify-center gap-4 text-sm opacity-80">
                    <div className="group duration-300">
                        <Link to={pathname === "/" ? "/PoW" : "/"}>{pathname === "/" ? "PoW" : "Home"}</Link>
                        <div className="w-full h-0.5 b-linear-to-l from-transparent to-primary group-hover:bg-primary duration-300 mt-1"></div>
                    </div>

                    {/* <Link to="/projects">Buy me coffee</Link> */}
                    {/* <Link href="/projects"></Link> */}
                </div>
                <div className="text-sm opacity-60 flex gap-2 item-center justify-center">
                    <a href="https://github.com/akasintech" target="_blank" rel="noopener noreferrer" className="max-h-[17.5px]"><TbBrandGithub /></a>
                    <a href="https://x.com/akasintech" target="_blank" rel="noopener noreferrer" className="max-h-[17.5px]"><TbBrandTwitter /></a>
                    <a href="https://www.instagram.com/charles_akachi" target="_blank" rel="noopener noreferrer" className="max-h-[17.5px]"><TbBrandInstagram /></a>
                    <a href="https://www.linkedin.com/in/akasintech" target="_blank" rel="noopener noreferrer" className="max-h-[17.5px]"><TbBrandLinkedin />&nbsp;</a>
                    <Toggle />
                </div>
            </div>
        </div>
    )
}