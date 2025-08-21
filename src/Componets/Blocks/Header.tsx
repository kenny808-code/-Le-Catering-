import Logo from "../Commons/Logo";
import Nav from "../Commons/Nav";

function Header(){
    return(
        <header className="fixed w-full sticky-top z-100 flex justify-between items-center bg-white text-black h-13.5
         shadow-lg px-5 font-serif text-sm">
            < Logo />
            <Nav />
            
        </header>
    );
}
export default Header;


// import { useState, useEffect } from "react";

// export const useScrollHeader = (scrollThreshold = 50) => {
//   const [isScrolled, setIsScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > scrollThreshold);
//     };
    
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [scrollThreshold]);

//   const scrollToSection = (sectionId: string) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({ behavior: "smooth" });
//     }
//   };

//   return { isScrolled, scrollToSection };
// };