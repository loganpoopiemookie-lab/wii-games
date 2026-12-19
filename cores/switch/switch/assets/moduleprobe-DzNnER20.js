const e=self;e.onmessage=async t=>{let n;try{await import(
/* @vite-ignore */
t.data),n={probed:null}}catch(e){n={probed:String(e)}}e.postMessage(n)};