function lines(s) {
  if (!s.length) return [];
  const p=s.split(/(?<=\n)/);
  if(p[p.length-1]==='') p.pop();
  return p;
}

function middle(a,b,l,ar,br) {
  const n=ar-l,m=br-l;
  if(!n) return new Array(m).fill(1);
  if(!m) return new Array(n).fill(-1);
  // A row holds only reachable diagonals, and stores absolute progress in the old middle.
  const rows=[new Int32Array([0])];
  // Prefix has already been stripped, so row zero cannot advance.
  for(let d=1;d<=n+m;d++){
    const prev=rows[d-1], cur=new Int32Array(d+1);
    cur.fill(-1);
    for(let i=0;i<=d;i++){
      const k=2*i-d;
      const del=i ? prev[i-1] : -1;
      const ins=i<d ? prev[i] : -1;
      // Compare the actual endpoints after an edit. Equal endpoints take deletion.
      const dx=del>=0 && del<n ? del+1 : -1;
      const ix=ins>=0 && ins-k<m+1 ? ins : -1;
      let x=dx>=ix?dx:ix;
      if(x<0) continue;
      let y=x-k;
      while(x<n && y<m && a[l+x]===b[l+y]) {x++;y++;}
      cur[i]=x;
      if(x===n && y===m){
        let ri=i,rx=x,ry=y;
        const rev=[];
        for(let rd=d;rd>0;rd--){
          const rk=2*ri-rd,p=rows[rd-1];
          const q=ri?p[ri-1]:-1,t=ri<rd?p[ri]:-1;
          const dd=q>=0&&q<n?q+1:-1, ii=t>=0&&t-rk<m+1?t:-1;
          const takeDel=dd>=ii;
          const start=takeDel?dd:ii;
          for(let z=rx;z>start;z--)rev.push(0);
          rev.push(takeDel?-1:1);
          if(takeDel){ri--;rx=q;ry=q-rk+1;}else{rx=t;ry=t-rk-1;}
        }
        return rev.reverse();
      }
    }
    rows.push(cur);
  }
  throw new Error('no edit path');
}

export function run({old,new:next}) {
  const a=lines(old),b=lines(next);
  const n=a.length,m=b.length;
  let l=0;while(l<n&&l<m&&a[l]===b[l])l++;
  const header='makefun-diff/1 old='+n+' new='+m;
  if(l===n&&l===m)return header+' hunks=0 deleted=0 inserted=0\n';
  let ar=n,br=m;while(ar>l&&br>l&&a[ar-1]===b[br-1]){ar--;br--;}
  const path=middle(a,b,l,ar,br);
  const ops=new Int8Array(l+path.length+n-ar);
  ops.set(path,l);
  let ai=0,bi=0,deleted=0,inserted=0;
  const hunks=[];
  const line=(tag,s)=>tag+s+(s.endsWith('\n')?'':'\n%\n');
  let i=0;
  while(i<ops.length){
    if(ops[i]===0){i++;ai++;bi++;continue;}
    const back=Math.min(3,i===0?0:countBack(ops,i));
    const ao=ai-back,bo=bi-back;
    const out=[];
    for(let j=0;j<back;j++)out.push(line('=',a[ao+j]));
    for(;;){
      const ai0=ai,bi0=bi;
      while(i<ops.length&&ops[i]!==0){if(ops[i++]<0)ai++;else bi++;}
      for(let j=ai0;j<ai;j++)out.push(line('-',a[j]));
      for(let j=bi0;j<bi;j++)out.push(line('+',b[j]));
      deleted+=ai-ai0;inserted+=bi-bi0;
      let end=i;while(end<ops.length&&ops[end]===0&&end-i<=6)end++;
      const count=end-i;
      const join=count<=6&&end<ops.length;
      const keep=join?count:Math.min(3,count);
      for(let j=0;j<keep;j++)out.push(line('=',a[ai+j]));
      i+=keep;ai+=keep;bi+=keep;
      if(!join)break;
    }
    hunks.push('@ '+(ao+1)+' '+(ai-ao)+' '+(bo+1)+' '+(bi-bo)+'\n'+out.join(''));
  }
  return header+' hunks='+hunks.length+' deleted='+deleted+' inserted='+inserted+'\n'+hunks.join('');
}
function countBack(ops,i){let n=0;while(n<3&&i>n&&ops[i-n-1]===0)n++;return n;}
