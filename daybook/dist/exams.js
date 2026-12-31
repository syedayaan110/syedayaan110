// Search suggestions only. A name never supplies study content or a date.
const examGroups={
'Engineering & technology':[
'JEE Main','JEE Advanced','BITSAT','AMUEEE','VITEEE','SRMJEEE','MET (Manipal)','AEEE (Amrita)','KIITEE','COMEDK UGET','WBJEE','MHT CET','KCET','KEAM','AP EAPCET','TG EAPCET','GUJCET','Assam CEE','OJEE','TJEE','HPCET','SMIT Online Admission Test','IIIT Hyderabad UGEE','NATA','GATE','NIMCET','PGEE (IIIT Hyderabad)','AP PGECET','TG PGECET','WB JECA','WB JELET','TANCET MCA','MAH MCA CET','Karnataka PGCET','JEECUP','AP POLYCET','TG POLYCET','Bihar DCECE'],
'University & research':[
'CUET UG','CUET PG','IIT JAM','IISER Aptitude Test (IAT)','NEST','ISI Admission Test','CMI Entrance Examination','UGC NET','Joint CSIR UGC NET','ICAR AIEEA PG','ICAR AICE JRF/SRF (PhD)','GAT-B','DBT BET','JEST','TIFR GS','NBHM Doctoral Scholarship Test','JMI Entrance Examination','CUSAT CAT','SAAT','PU CET UG','PU CET PG','WB PUBDET','WB PUMDET','AP PGCET'],
'Medicine, pharmacy & nursing':[
'NEET UG','NEET PG','NEET MDS','NEET SS','INI CET','INI SS','FMGE','DNB PDCET','FET (NBEMS)','GPAT','NIPER JEE','AIAPGET','AIIMS BSc Nursing','AIIMS MSc Nursing','AIIMS NORCET','WB JENPAS UG','WB JEMAS PG','ABVMU CNET','MH Nursing CET'],
'Management & hospitality':[
'CAT','XAT','CMAT','MAT','ATMA','NMAT by GMAC','SNAP','MICAT','MAH MBA/MMS CET','TANCET MBA','KMAT Kerala','KMAT Karnataka','AP ICET','TG ICET','IPMAT Indore','IPMAT Rohtak','JIPMAT','SET (Symbiosis)','NPAT','CHRIST Entrance Test','NCHM JEE','IBSAT'],
'Law, design & fine arts':[
'CLAT UG','CLAT PG','AILET','SLAT','MH CET Law 3 Year','MH CET Law 5 Year','AP LAWCET','TG LAWCET','AP PGLCET','TG PGLCET','KLEE','AIBE','NID DAT','NIFT Entrance Examination','UCEED','CEED','SEED','MAH AAC CET','FDDI AIST','IICD Entrance Test'],
'Civil services & government':[
'UPSC Civil Services Examination (CSE)','UPSC Indian Forest Service (IFoS)','UPSC Engineering Services (ESE)','UPSC Combined Medical Services (CMS)','UPSC Combined Geo-Scientist','UPSC IES/ISS','UPSC EPFO EO/AO','UPSC EPFO APFC','SSC CGL','SSC CHSL','SSC MTS','SSC CPO','SSC GD Constable','SSC JE','SSC Stenographer','SSC Selection Post','SSC Combined Hindi Translators','RRB NTPC','RRB Group D','RRB JE','RRB ALP','RRB Technician','RRB Paramedical','RPF Constable','RPF SI','FCI Assistant Grade III','ISRO Scientist/Engineer','BARC OCES/DGFS','DRDO CEPTAM'],
'Banking, insurance & finance':[
'SBI PO','SBI Clerk','SBI SO','IBPS PO','IBPS Customer Service Associate (Clerk)','IBPS SO','IBPS RRB Officer Scale I','IBPS RRB Office Assistant','IBPS RRB Officer Scale II','IBPS RRB Officer Scale III','RBI Grade B','RBI Assistant','NABARD Grade A','SEBI Grade A','SIDBI Grade A','IRDAI Assistant Manager','LIC AAO','LIC ADO','NIACL AO','NIACL Assistant','UIIC AO','GIC Assistant Manager','CA Foundation','CA Intermediate','CA Final','CSEET','CS Executive','CS Professional','CMA Foundation','CMA Intermediate','CMA Final','JAIIB','CAIIB'],
'Defence & uniformed services':[
'NDA & NA','CDS','AFCAT','UPSC CAPF AC','Indian Navy Agniveer SSR','Indian Navy Agniveer MR','Indian Army Agniveer CEE','Indian Air Force Agniveervayu','Indian Coast Guard CGEPT','Indian Coast Guard CGCAT','UP Police Constable','UP Police SI','Delhi Police Constable','Bihar Police Constable','Bihar Police SI','Rajasthan Police Constable'],
'State public services':[
'UPPSC PCS','BPSC Combined Competitive Exam','MPPSC State Service','RPSC RAS','MPSC Rajyaseva','WBCS','Kerala PSC KAS','Karnataka PSC KAS','TNPSC Group I','TNPSC Group II','TNPSC Group IV','APPSC Group I','APPSC Group II','TGPSC Group I','TGPSC Group II','GPSC Class 1 & 2','HPSC HCS','Punjab PCS','OPSC Odisha Civil Services','APSC CCE','JPSC Combined Civil Services','CGPSC State Service','JKPSC Combined Competitive Exam','UKPSC PCS','HPPSC HPAS','UPSSSC PET'],
'Teaching & education':[
'CTET','UPTET','REET','HTET','Bihar STET','BPSC TRE','MAHA TET','KTET','KARTET','TNTET','AP TET','TG TET','OTET','OSSTET','PSTET','Assam TET','West Bengal TET','KVS PRT','KVS TGT','KVS PGT','DSSSB TGT','DSSSB PGT','NCET','UP BEd JEE','Bihar CET BEd','Rajasthan PTET','MAH BEd CET','MH SET','KSET','GSET'],
'School & scholarships':[
'CBSE Class 10','CBSE Class 12','ICSE Class 10','ISC Class 12','NIOS Secondary','NIOS Senior Secondary','UP Board Class 10','UP Board Class 12','Bihar Board Matric','Bihar Board Intermediate','Maharashtra SSC','Maharashtra HSC','West Bengal Madhyamik','West Bengal Higher Secondary','Karnataka SSLC','Karnataka II PUC','Kerala SSLC','Kerala Plus Two','Tamil Nadu SSLC','Tamil Nadu HSE','RBSE Class 10','RBSE Class 12','MP Board Class 10','MP Board Class 12','JNVST','AISSEE','NMMS','IOQM','RMO','INMO','NSEP','NSEC','NSEB','NSEA','NSEJS']
}
const examsList=Object.entries(examGroups).flatMap(([group,names])=>names.map(name=>({group,name}))).sort((a,b)=>a.name.localeCompare(b.name))
const searchKey=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
const aliases={'NEET UG':'neet undergraduate','JEE Main':'jee mains','GATE':'graduate aptitude test in engineering cse','UPSC Civil Services Examination (CSE)':'ias civil services prelims mains','IBPS RRB Office Assistant':'rrb clerk','IBPS RRB Officer Scale I':'rrb po','AMUEEE':'aligarh muslim university engineering','CAT':'common admission test','CDS':'combined defence services','NDA & NA':'national defence academy','SSC CGL':'combined graduate level','SBI PO':'state bank of india probationary officer','TG EAPCET':'ts eamcet','AP EAPCET':'ap eamcet','Joint CSIR UGC NET':'csir net'}
function lookup(q){
 const s=searchKey(q)
 return examsList.map(x=>({...x,rank:!s?0:searchKey(x.name)===s?0:searchKey(x.name).startsWith(s)?1:searchKey(x.name+' '+(aliases[x.name]||'')).includes(s)?2:searchKey(x.group).includes(s)?3:4})).filter(x=>x.rank<4).sort((a,b)=>a.rank-b.rank)
}
