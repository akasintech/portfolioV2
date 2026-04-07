import { HrLeftLine } from "./hr-line";
export default function Footer() {
const date = new Date()
  return (
    <footer>
      <HrLeftLine />
      <div id="end-marker" style={{padding: '15px 30px'}} className="h-25 py-10 flex items-center px-5 w-full opacity-50">
        © {date.getFullYear()} Akasintech. All rights reserved.
      </div>
    </footer>
  );
}