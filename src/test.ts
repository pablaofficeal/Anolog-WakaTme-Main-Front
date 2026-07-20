const browserInfo = {
  userAgent: navigator.userAgent,      
  language: navigator.language,        
  platform: navigator.platform,        
  online: navigator.onLine,            
  hardwareConcurrency: navigator.hardwareConcurrency 
};

const screenInfo = {
  screenWidth: screen.width,           
  screenHeight: screen.height,         
  windowWidth: window.innerWidth,      
  windowHeight: window.innerHeight,    
  devicePixelRatio: window.devicePixelRatio 
};

const pageInfo = {
  url: location.href,                  
  host: location.host,                 
  pathname: location.pathname,         
  protocol: location.protocol          
};

const memory = (navigator as any).deviceMemory 
  ? (navigator as any).deviceMemory 
  : "Not supported";

console.info("Browser data: ", browserInfo)
console.info("Screen data: ", screenInfo)
console.info("Page data: ", pageInfo)
console.info("Memory (GB): ", memory)
