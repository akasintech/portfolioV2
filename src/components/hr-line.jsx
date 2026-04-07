import { cn } from "../lib/utils"
export function HrRightLine({className}) {
    return <div className={cn("w-[300px] h-[2px] bg-gradient-to-r from-transparent to-primary mt-10" , className)} style={{marginTop: '30px'}}></div>;
}

export function HrLeftLine({className}) {
    return <div className={cn("w-[300px] h-[2px] bg-gradient-to-l from-transparent to-primary mt-10" , className)} style={{marginTop: '30px'}}></div>;
}