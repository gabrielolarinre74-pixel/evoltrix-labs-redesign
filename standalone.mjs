import {build} from 'vite'
import {readFileSync, writeFileSync} from 'node:fs'

const bundle = await build({
  build:{
    write:false,
    assetsInlineLimit: 100000,
    chunkSizeWarningLimit: 700,
    rolldownOptions:{ output:{codeSplitting:false} }
  }
})
const js=bundle.output.filter(o=>o.type==='chunk')
const asset=ext=>bundle.output.find(o=>o.fileName.endsWith(ext)).source
if(js.length!==1) throw Error('Expected a single JS bundle')
const inline=(name,mime)=>'data:'+mime+';base64,'+readFileSync('public/'+name).toString('base64')
const script=js[0].code.replaceAll('</script','<\\/script')
const html=asset('.html')
 .replace(/<script [^>]*><\/script>/,'')
 .replace(/<link rel="stylesheet"[^>]*>/,()=>'<style>'+asset('.css')+'</style>')
 .replace('</body>',()=>'<script type="module">'+script+'</script></body>')
 .replaceAll('./studio.webp',()=>inline('studio.webp','image/webp'))
 .replaceAll('./monogram.webp',()=>inline('monogram.webp','image/webp'))
 .replaceAll('./mark.svg',()=>inline('mark.svg','image/svg+xml'))
const license=readFileSync('public/Manrope-LICENSE.txt','utf8')
writeFileSync('dist/Evoltrix-Labs.html',html+'\n<!--\n'+license.replaceAll('--','- -')+'\n-->')

