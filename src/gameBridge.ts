import {create} from 'zustand';
export const useGame=create<{revision:number}>(set=>({revision:0}));
export function refresh(){useGame.setState(x=>({revision:x.revision+1}))}
export type GameAPI={state:()=>any;action:(name:string,...args:any[])=>void;page:(id:number)=>string;app:(id:number)=>string;names:()=>string[];money:(n:number)=>string};
declare global {interface Window {gameAPI:GameAPI;gameRefresh:()=>void}}
window.gameRefresh=refresh;
export const game=()=>window.gameAPI;
