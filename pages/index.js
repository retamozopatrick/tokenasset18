import Head from "next/head";
import dynamic from "next/dynamic";
const App=dynamic(()=>import("../components/App"),{ssr:false});
export default function Home(){return(<><Head><title>TokenAsset — Real Estate for Everyone</title><meta name="viewport" content="width=device-width,initial-scale=1"/><meta name="theme-color" content="#07101C"/></Head><App/></>);}
