const Database=require('better-sqlite3'),fs=require('fs');
const db=new Database('fitos.db');db.exec(fs.readFileSync('schema.sql','utf8'));
const data=JSON.parse(fs.readFileSync('muscles.json','utf8'));
const g=db.prepare('INSERT OR IGNORE INTO muscle_groups(name,slug) VALUES(?,?)'),gid=db.prepare('SELECT id FROM muscle_groups WHERE name=?'),
m=db.prepare('INSERT INTO muscles(group_id,name,function) VALUES(?,?,?)');
db.transaction(()=>{db.exec('DELETE FROM muscles');for(const[n,list]of Object.entries(data)){g.run(n,n.toLowerCase().replace(/\s+/g,'-'));const id=gid.get(n).id;list.forEach(x=>m.run(id,x.name,x.function))}})();
console.log('Seeded',db.prepare('SELECT COUNT(*) c FROM muscles').get().c,'muscles');
