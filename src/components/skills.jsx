import React, { useEffect, useState, useRef } from "react";
import { DiCss3, DiGit, DiHtml5, DiNodejs, DiReact, DiWordpress } from "react-icons/di";
import { TbBrandBootstrap, TbBrandFirebase, TbBrandFramerMotion, TbBrandJavascript, TbBrandMongodb, TbBrandNextjs, TbBrandPython, TbBrandReactNative, TbBrandTailwind, TbBrandTypescript, TbCurrencySolana, TbRecycle, TbRecycleOff, TbRepeat, TbRotate360, } from "react-icons/tb";
import { motion, useInView } from "framer-motion";
import { HrRightLine } from './hr-line'

export default function Skills() {
  const containerRef = useRef(null);
  // detect when the whole grid enters the viewport
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  const skills = [
    { name: "HTML", icon: DiHtml5, color: '#F06529' },
    { name: "CSS", icon: DiCss3, color: '#2965f1' },
    { name: "JavaScript", icon: TbBrandJavascript, color: '#F0DB4F' },
    { name: "TypeScript", icon: TbBrandTypescript, color: '#007acc' },
    { name: "React", icon: DiReact, color: '#61DBFB' },
    { name: "Node.js", icon: DiNodejs, color: '#66cc33' },
    { name: "Next.js", icon: TbBrandNextjs, color: '#0070F3' },
    { name: "TailwindCSS", icon: TbBrandTailwind, color: '#3490dc' },
    { name: "Bootstrap", icon: TbBrandBootstrap, color: '#563d7c' },
    { name: "Solana", icon: TbCurrencySolana, color: '#DC1FFF' },
    { name: "MongoDB", icon: TbBrandMongodb, color: '#4DB33D' },
    { name: "Framer Motion", icon: TbBrandFramerMotion, color: '#0055FF' },
    { name: "Python", icon: TbBrandPython, color: '#4B8BBE' },
    { name: "Firebase", icon: TbBrandFirebase, color: '#FFC400' },
    { name: "Git", icon: DiGit, color: '#F06529' },
    { name: "WordPress", icon: DiWordpress, color: '#21759B' },
    { name: "React Native", icon: TbBrandReactNative, color: '#61DBFB' },
  ];
  const svgs = [
    {
      blobs: (<svg
        width="100"
        height="100"
        viewBox="0 0 600 600"
        visibility={'visible'}
        xmlns="http://www.w3.org/2000/svg"
        className=""
      >
        <path
          stroke="none"
          strokeWidth="20"
          strokeDasharray='1000'
          strokeLinecap="round"
          fill="var(--background)"
          className=""
          d="M300,541.5067337569781C382.14930387511276,545.0595476570109,479.8736841581634,548.3450877840088,526.4010558755058,480.5488172755941C571.5218469581645,414.80211281144784,517.5187510058486,332.0715597781072,496.52539010469104,255.14436215662573C477.37192572678356,184.95920475031193,473.57363656557914,105.61284051026155,413.0603344069578,65.22779650032875C343.27470386102294,18.654635553484475,251.2091493199835,5.337323636656869,175.0934190732945,40.62881213300186C97.87086631185822,76.43348514350839,51.98124368387456,156.15599469081315,36.44837278890362,239.84606092416172C21.716077023791087,319.22268207091537,43.775223500013084,401.1760424656574,96.891909868211,461.97329694683043C147.22146801428983,519.5804099606455,223.5754009179313,538.201003339737,300,541.5067337569781"
        ></path>
      </svg>)
    },
    {
      blobs: (<svg
        width="100"
        height="100"
        strokeWidth="20"
        strokeDasharray='1000'
        strokeLinecap="round"
        viewBox="0 0 600 600"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          stroke="none"
          strokeWidth="0"
          fill="var(--background)"
          className="svg"
          d="M300,503.46388370962813C374.79870501325706,506.71871716319447,464.8034551963731,527.1746412648533,510.4981551193396,467.86667711651364C555.9287308511215,408.9015244558933,512.6030010748507,327.5744911775523,490.211057578863,256.5855673507754C471.097692560561,195.9906835881958,447.69079081568157,138.11976852964426,395.19560036434837,102.3242989838813C329.3053358748298,57.3949838291264,248.02791733380457,8.279543830951368,175.87071277845988,42.242879143198664C103.41431057327972,76.34704239035025,93.79494320519305,170.9812938413882,81.28167332365135,250.07896920659033C70.17666984294237,320.27484674793965,64.84698225790005,396.69656628748305,111.28512138212992,450.4950937839243C156.20124167950087,502.5303643271138,231.32542653798444,500.4755392045468,300,503.46388370962813"
        ></path>
      </svg>),
    },
    {
      blobs: (
        <svg
          width="100"
          height="100"
          strokeWidth="20"
          strokeDasharray='1000'
          strokeLinecap="round"
          viewBox="0 0 600 600"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            stroke="none"
            strokeWidth="0"
            fill="var(--background)"
            className="svg duration-500"
            d="M300,532.3542879108572C369.38199826031484,532.3153073249985,429.10787420159085,491.63046689027357,474.5244479745417,439.17860296908856C522.8885846962883,383.3225815378663,569.1668002868075,314.3205725914397,550.7432151929288,242.7694973846089C532.6665558377875,172.5657663291529,456.2379748765914,142.6223662098291,390.3689995646985,112.34683881706744C326.66090330228417,83.06452184765237,258.84405631176094,53.51806209861945,193.32584062364296,78.48882559362697C121.61183558270385,105.82097193414197,62.805066853699245,167.19869350419734,48.57481801355237,242.6138429142374C34.843463184063346,315.3850353017275,76.69343916112496,383.4422959591041,125.22947124332185,439.3748458443577C170.7312796277747,491.8107796887764,230.57421082200815,532.3932930995766,300,532.3542879108572"
          ></path>
        </svg>
      )
    },
    {
      blobs: (
        <svg
          width="100"
          height="100"
          strokeWidth="20"
          strokeDasharray='1000'
          strokeLinecap="round"
          viewBox="0 0 600 600"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            stroke="none"
            strokeWidth="0"
            fill="var(--background)"
            className="svg duration-500"
            d="M300,582.0697525312426C382.5290701553225,586.8405444964366,449.9789794690241,525.3245884688669,502.5850820975895,461.55621195738473C556.606425686781,396.0723002908107,615.8543463187945,314.28637112970534,586.6730223649479,234.56875336149918C558.9533121210079,158.8439757836574,454.9685369536778,164.00468322053177,381.49747125262974,130.76875717737553C312.15926192815925,99.40240125094834,248.97055460311594,18.661163978235184,179.8680185752513,50.54337015887873C110.5421016452524,82.52863877960104,119.82277516462835,180.83849132639028,109.12597500060166,256.43424936330496C100.08760227029461,320.3096726198365,92.17705696193138,384.0621239912766,124.79988738764834,439.7174275375508C164.83382741302287,508.01625554203684,220.96474134820875,577.5009287672846,300,582.0697525312426"
          ></path>
        </svg>
      )
    },
    // Additional random SVG blobs (all large, oddly shaped circles)
    {
      blobs: (
        <svg width="100" height="100" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
          <path stroke="none" strokeWidth="20" fill="var(--background)" className="svg1" d="M300,540C380,560,500,520,540,420C580,320,520,100,420,160C320,120,100,100,120,220C40,300,60,420,160,480C260,540,220,520,300,540Z" />
        </svg>
      )
    },
    {
      blobs: (
        <svg width="100" height="100" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
          <path stroke="none" strokeWidth="20" fill="var(--background)" className="svg duration-500" d="M300,570C400,590,550,500,570,400C590,300,500,100,400,130C300,110,100,100,130,300C110,400,100,550,300,570Z" />
        </svg>
      )
    },
    {
      blobs: (
        <svg width="100" height="100" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
          <path stroke="none" strokeWidth="20" fill="var(--background)" className="svg2" d="M300,520C370,570,520,540,560,420C600,300,540,180,420,140C300,100,180,160,140,280C100,400,230,470,300,520Z" />
        </svg>
      )
    },
    {
      blobs: (
        <svg width="100" height="100" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
          <path stroke="none" strokeWidth="20" fill="var(--background)" className="svg3" d="M300,560C420,600,600,420,540,300C480,180,420,120,300,100C180,80,100,180,100,300C100,420,180,520,300,560Z" />
        </svg>
      )
    },
    {
      blobs: (
        <svg width="100" height="100" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
          <path stroke="none" strokeWidth="20" fill="var(--background)" className="svg4" d="M300,530C390,590,570,510,570,400C570,290,510,110,400,110C290,110,110,190,110,300C110,410,210,470,300,530Z" />
        </svg>
      )
    },
    {
      blobs: (
        <svg width="100" height="100" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
          <path stroke="none" strokeWidth="20" fill="var(--background)" className="svg5" d="M300,510C370,590,570,470,570,350C570,230,470,110,350,110C230,110,110,230,110,350C110,470,230,510,300,510Z" />
        </svg>
      )
    },
    {
      blobs: (
        <svg width="100" height="100" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
          <path stroke="none" strokeWidth="20" fill="var(--background)" className="svg6" d="M300,540C420,600,600,420,540,300C480,180,420,120,300,100C180,80,100,180,100,300C100,420,180,520,300,540Z" />
        </svg>
      )
    },
    {
      blobs: (
        <svg width="100" height="100" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
          <path stroke="none" strokeWidth="20" fill="var(--background)" className="svg7" d="M300,520C370,570,520,540,560,420C600,300,540,180,420,140C300,100,180,160,140,280C100,400,230,470,300,520Z" />
        </svg>
      )
    }
  ]
  function shuffleArray(array) {
    let currentIndex = array.length;
    let randomIndex;

    // While there remain elements to shuffle.
    while (currentIndex !== 0) {
      // Pick a remaining element.
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;

      // And swap it with the current element.
      [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }

    return array;
  }


  return (
    <div className="w-full my-20 overflow-hidden pb-20">
      {/* Header */}
      <div style={{ padding: '30px 0' }} className="flex relative flex-col items-center justify-center w-full text-center overflow-hidden">
        <h1 className="sm:text-[2.5em] text-[2rem] font-semibold">SKILLS</h1>
        <HrRightLine className='absolute right-0' />
      </div>



      {/* Skills container */}
      <div
        className={`relative min-w-screen flex justify-center min-h-screen overflow-hidden`}
      >
        <div
          ref={containerRef}
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))' }} className={`padding grid min-w-screen p-8 h-full min-h-screen gap-4 overflow-hidden`}>
          {shuffleArray([...skills, ...skills]).map((skill, index) => {
            const randomBlob = svgs[Math.floor(Math.random() * svgs.length)];
            const delay = Math.random() * 1.5 + 0.2; 
            const duration= Math.random() * 3.5 + 0.2; 
            // random starting offset for the "fall" effect
            const startY = 100 + Math.random() * 200;
            const startX = (Math.random() - 0.5) * 50;
            return (
              <motion.div
                key={index}
                initial={{ x: startX, y: startY, opacity: 0 }}
                animate={isInView ? { x: 0, y: 0, opacity: 1 } : {}}
                transition={{
                  y: { type: "spring", duration, delay },
                  x: { type: "spring", duration, delay },
                  opacity: { duration: 0.5, delay }
                }}
                className={`flex flex-col items-center cursor-pointer`}
              >
                <div className="relative dark:border-input/40 border-input/70 border-2">
                  {randomBlob.blobs}
                  {React.createElement(skill.icon, {
                    className:
                      `text-[50px] absolute top-[30px] left-[30px] svg-shadow`,
                    style: { color: skill.color, backgroundColor: 'transparent', filter: `drop-shadow(5px 5px 20px ${skill.color})`, },
                  })}
                </div>
                <h4 className="text-xs no-wrap break-keep opacity-70 -mt-5 text-shadow-2xs relative z-20 font-bold text-center">{skill.name}</h4>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}