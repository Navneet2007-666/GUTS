const express=require('express'),cors=require('cors'),Database=require('better-sqlite3');
const db=new Database('fitos.db',{readonly:true}),app=express();app.use(cors());
app.get('/api/groups',(q,r)=>r.json(db.prepare('SELECT id,name,slug FROM muscle_groups ORDER BY id').all()));
app.get('/api/groups/:slug',(q,r)=>{const g=db.prepare('SELECT * FROM muscle_groups WHERE slug=?').get(q.params.slug);
 if(!g)return r.status(404).json({error:'Group not found'});
 r.json({...g,muscles:db.prepare('SELECT id,name,function FROM muscles WHERE group_id=?').all(g.id)})});
app.get('/api/search',(q,r)=>{const t='%'+String(q.query.q||'').slice(0,50)+'%';
 r.json(db.prepare('SELECT m.id,m.name,m.function,g.name AS "group" FROM muscles m JOIN muscle_groups g ON g.id=m.group_id WHERE m.name LIKE ? OR m.function LIKE ? LIMIT 25').all(t,t))});
app.listen(process.env.PORT||3000,()=>console.log('FitOS API on http://localhost:'+(process.env.PORT||3000)));
