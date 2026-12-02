'use strict';
importScripts('expedition.js?v=beta-0.1.0','calc.js?v=beta-0.1.0','beta-engine.js?v=beta-0.1.0');
self.onmessage=async event=>{
  try {
    const result=await RallyBeta.search(event.data,leaderBook,heroes,progress=>self.postMessage({type:'progress',progress}));
    self.postMessage({type:'complete',result});
  } catch(error){ self.postMessage({type:'error',message:error.message}); }
};
