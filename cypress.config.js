const { defineConfig }=require('cypress');
module.exports=defineConfig({video:true,screenshotOnRunFailure:true,e2e:{baseUrl:process.env.CYPRESS_BASE_URL||'http://localhost:3000',supportFile:false},viewportWidth:1280,viewportHeight:900});
