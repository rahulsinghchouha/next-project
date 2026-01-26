import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getDeviconClassName = (techName: string) =>{
  const normalizedTag = techName.toLowerCase().replace(/[ .]/g,'');

  const techMap:{[key:string]:string} = {
    javascript:"devicon-javascript-plain",
    js:"devicon-javascript-plain colored",
    typescript:"devicon-typescript-plain",
    ts:"devicon-typescript-plain",
    react:"devicon-react-original",
    html:"devicon-html5-plain",
    css:"devicon-css3-plain",
    tailwind:"devicon-tailwindcss-plain",
    nextjs:"devicon-nextjs-plain",
    nodejs:"devicon-nodejs-plain",
    mongodb:"devicon-mongodb-plain",
    git:"devicon-git-plain",  
    react_query:"devicon-react-original",
    redux:"devicon-redux-original",
  }


  return techMap[normalizedTag] ? `${techMap[normalizedTag]} colored` : "devicon-devicon-plain";
};
