import { Button } from "./ui/button";
import {useTheme}from 'next-themes'
import { HrLeftLine } from "./hr-line";
import heroLight from '../assets/heroLight.png'
import heroDark from '../assets/heroDark.png'
import { useEffect, useState } from "react";
import { TbArrowDown, TbBrandGithub, TbBrandInstagram, TbBrandLinkedin, TbBrandTwitter, TbChevronCompactDown, TbChevronDown } from "react-icons/tb";
export default function Hero() {
    const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";
  return (
    <section  className="padding relative w-full overflow-hidden flex justify-center items-center sm:px-20 m-20 px-5">
      <div className="flex gap-8 lg:flex-row-reverse flex-col w-full items-center justify-between">
        <div className="shrink-0 w-full max-w-110 flex justify-center items-center">
          <div style={{padding: '3px'}} className="w-full sm:h-125  overflow-hidden">
          <img src={isDark ? heroDark : heroLight} width='100%' alt='An Image of Akasintech' className="object-cover "/>
          </div>
        </div>
        <div className="w-full px-40" >
          <div className="flex flex-col gap-3 w-full">
            <div className="">
              <p className="opacity-50 text-sm">Hello, I am</p>
              <h2 className="sm:text-[4rem] text-[2.5rem] font-semibold">Akasintech</h2>
            </div>
            <p className="opacity-70 text-lg">Software Developer, Advocate & Community Manager</p>
            <HrLeftLine className={'absolute -left-4 lg:w-125 w-75 md:top-53 top-93 opacity-70'}/>
            </div>
            <div>
              <p className="text-md max-w-125 opacity-50" >
                With experience in Software development, I craft visually appealing engaging digital products that helps your business grow 100x!
              </p>
            </div>
            <div style={{marginTop: '30px'}} className="mt-10 flex gap-2 *:px-4">
              <Button style={{padding: `12px 24px`}} className='rounded-0'>Proof of Work</Button>
              <div className="group relative">
                <Button style={{padding: `12px 8px 12px 24px`}}  variant="outline" className='rounded-0 flex justify-between items-center gap-4'>Contact Me <TbChevronDown className="opacity-80 group-hover:rotate-180 duration-300"/></Button>
                <div className="absolute z-200 overflow-hidden h-0 group-hover:h-auto opacity-0 group-hover:opacity-100 duration-300 *:odd:bg-muted bg-input/30 flex flex-col left-0 w-full *:min-w-full top-full">
                    <a style={{padding: `6px 24px 6px 24px`}} href="https://github.com/akasintech" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm wrap break-keep"><TbBrandGithub />&nbsp;Github</a>
                    <a style={{padding: `6px 24px 6px 24px`}} href="https://x.com/akasintech" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm wrap break-keep"><TbBrandTwitter />X&nbsp;(Twitter)</a>
                    <a style={{padding: `6px 24px 6px 24px`}} href="https://www.instagram.com/charles_akachi" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm wrap break-keep"><TbBrandInstagram />&nbsp;Instagram</a>
                    <a style={{padding: `6px 24px 6px 24px`}} href="https://www.linkedin.com/in/akasintech" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm wrap break-keep"><TbBrandLinkedin />&nbsp;LinkedIn</a>
                </div>
              </div>
            </div>
        </div>
      </div>
    </section>
  )
}