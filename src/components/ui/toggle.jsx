import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "./button"

export default function Toggle() {
  const { theme, setTheme } = useTheme()


  return (
    <div>
      <div>
        <Button variant="outline" size="icon" onClick={() => theme === "dark" ? setTheme("light") : setTheme("dark")} className={`border-0 w-4 h-4 bg-transparent dark:bg-transparent dark:hover:bg-transparent`}>
          <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-90 dark:rotate-0" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </div>
    </div>
  )
}
