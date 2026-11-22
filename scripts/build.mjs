import {cp,mkdir,readFile,writeFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true});await cp('src','dist',{recursive:true});await cp('public','dist',{recursive:true});
const data={};for(const name of ['profile','categories','designProjects','videoProjects','siteConfig','navigation'])data[name]=JSON.parse(await readFile(`src/data/${name}.json`,'utf8'));
await writeFile('dist/data.js',`window.PORTFOLIO=${JSON.stringify(data)};`);console.log('Built dist: source, configuration and public assets.');
