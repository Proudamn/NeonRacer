export type Operation='+'|'-'|'*'|'/'
export type Settings={ops:Operation[],limit:number}
export type Question={text:string,answer:number,options:number[]}
export const DEFAULT:Settings={ops:['+','-'],limit:20}
const ri=(a:number,b:number)=>Math.floor(Math.random()*(b-a+1))+a
export function makeQuestion({ops,limit}:Settings):Question{
 const op=ops[ri(0,ops.length-1)]||'+';let a=0,b=0,answer=0;
 if(op==='+'){a=ri(0,limit);b=ri(0,limit-a);answer=a+b}
 else if(op==='-'){a=ri(0,limit);b=ri(0,a);answer=a-b}
 else if(op==='*'){a=ri(1,limit);b=ri(1,Math.floor(limit/a));answer=a*b}
 else {b=ri(1,Math.max(1,Math.floor(Math.sqrt(limit))));answer=ri(1,Math.floor(limit/b));a=b*answer}
 const options=[answer];let attempts=0;
 while(options.length<3&&attempts++<100){const candidate=answer+ri(1,Math.max(3,Math.ceil(limit/6)))*(Math.random()<.5?-1:1);if(candidate>=0&&candidate<=limit&&!options.includes(candidate))options.push(candidate)}
 for(let v=0;options.length<3&&v<=limit;v++)if(!options.includes(v))options.push(v)
 for(let i=options.length-1;i>0;i--){const j=ri(0,i);[options[i],options[j]]=[options[j],options[i]]}
 return {text:`${a} ${{'+':'+','-':'−','*':'×','/':'÷'}[op]} ${b} = ?`,answer,options}
}
