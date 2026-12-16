function diagram(i){
const rect=(x,y,w,h,c='#cce4ba')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+c+'"/>',
circle=(x,y,r,c='#766299')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>',
label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" font-size="14" font-weight="600" font-family="Arial" fill="#302745" text-anchor="middle">'+t+'</text>',
rep=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join(''),
p='#c7bce1',o='#f2ba84',g='#286653',w='#fff',
line=(x,y,a,b)=>'<path d="M'+x+' '+y+'L'+a+' '+b+'" stroke="#423854" stroke-width="1.5" stroke-dasharray="4 3"/>',
layers=(a)=>a.map((t,k)=>rect(48,6+26*k,264,23,[p,o,'#cce4ba','#dedee5'][k])+label(180,23+26*k,t)).join(''),
art=[
circle(99,30,26)+circle(99,81,25,g)+rect(95,106,206,5,o)+label(186,34,'Форма')+label(187,85,'Полотно')+label(283,101,'Картон'),
rep(2,k=>rect(12+k*176,52,158,36)+rep(6,j=>line(18+k*176,55+j*6,162+k*176,60+j*4)))+rect(188,47,158,6,o)+circle(91,25,11)+circle(267,25,11)+'<path fill="#766299" d="M34 51L80 45L134 51L99 57L112 71L78 62L51 66L68 55Z"/>'+rect(250,40,34,7,'#766299')+label(90,106,'А')+label(268,106,'Б'),
rep(10,j=>rect(38+j*2,27-j*2,106,66,j%2?p:w))+label(108,48,'20 × 25 см')+label(99,109,'10 шт. · 45 г')+rep(12,j=>rect(204,19+j*6,102,5,j%2?p:o))+line(317,19,317,90)+label(261,108,'100 шт. · 12 мм'),
rect(30,10,300,88)+line(128,10,128,98)+line(229,10,229,98)+label(79,60,'97 мм')+label(179,60,'100 мм')+label(278,60,'100 мм')+rect(26,10,3,88,o)+rect(331,10,3,88,o),
layers(['Зображення','Лицьовий матеріал','X','Підкладка']),
layers(['↓ Погляд','Кольоровий шар','X','Темний вміст']),
rect(22,10,310,31,w)+rect(22,77,310,31,w)+rect(90,69,59,8,g)+rect(90,41,59,8,p)+label(175,31,'Сусідній аркуш')+label(176,98,'Свіжа плашка')+label(230,58,'↑ контакт'),
'<path d="M38 68H151Q205 68 261 12" fill="none" stroke="#766299" stroke-width="12"/><path d="M38 78H151Q205 78 268 20" fill="none" stroke="#e49e56" stroke-width="6"/>'+rect(38,82,280,6,g)+rect(38,89,280,17,w)+label(89,49,'Плівка')+label(275,70,'Розрив'),
rect(30,50,232,14)+rect(262,50,67,14,o)+line(262,27,262,89)+label(32,88,'0 с')+label(255,22,'14 с')+label(326,88,'18 с')+label(143,40,'Відкритий час'),
['Вода','Свіжа','Робоча'].map((a,k)=>label(47,26+k*34,a)+rect(88,10+k*34,[56,176,205][k],21,[p,'#cce4ba',o][k])+label(321,26+k*34,[420,1320,1540][k])).join(''),
rep(8,k=>rect(10+k%4*39,18+Math.floor(k/4)*34,36,31,p))+rep(4,k=>rect(204+k%2*72,18+Math.floor(k/2)*34,69,31))+label(88,105,'Блок · один бік')+label(275,105,'Обкладинки')
];
return '<svg aria-hidden="true" viewBox="0 0 360 116" style="display:block;background:#f4f2ed;border-radius:10px;width:100%;max-width:510px;margin:14px auto">'+art[i]+'</svg>'
}
