import os, json, urllib.request, datetime, pathlib, html
query = """query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}} repositories(first:100,ownerAffiliations:OWNER,isFork:false,privacy:PUBLIC){totalCount nodes{name stargazerCount forkCount primaryLanguage{name}}}}}"""
req=urllib.request.Request("https://api.github.com/graphql",data=json.dumps({"query":query,"variables":{"login":"syedayaan110"}}).encode(),headers={"Authorization":"Bearer "+os.environ["GH_TOKEN"],"Content-Type":"application/json","User-Agent":"profile-city"})
with urllib.request.urlopen(req,timeout=30) as r: data=json.load(r)
if data.get("errors"): raise RuntimeError(data["errors"])
u=data["data"]["user"]; cal=u["contributionsCollection"]["contributionCalendar"]; weeks=cal["weeks"]; repos=u["repositories"]; nodes=repos["nodes"]
out=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540"><rect x="2" y="2" width="956" height="536" rx="20" fill="#101522" stroke="#7162ad" stroke-width="2"/><g font-family="Arial,sans-serif" fill="#dce6fa">','<text x="30" y="40" font-size="13" fill="#22d3ee">06 / CONTRIBUTION CITY</text>','<text x="30" y="76" font-size="28" font-weight="bold">Every contribution builds the city.</text>']
def text(x,y,s,size=16): out.append(f'<text x="{x}" y="{y}" font-size="{size}">{html.escape(str(s))}</text>')
def stars(count):
 return f"{count} star" if count == 1 else f"{count} stars"
text(30,112,f'{cal["totalContributions"]} contributions • {repos["totalCount"]} public non-fork repositories • {stars(sum(n["stargazerCount"] for n in nodes))}',17)
for w,week in enumerate(weeks):
 for d,day in enumerate(week["contributionDays"]):
  n=day["contributionCount"]; x=90+w*14+d*7; y=190+w*3-d*10; h=min(95,n*7); col="#1d345a" if n==0 else "#22b8cf" if n<4 else "#a78bfa"
  out.append(f'<g><title>{day["date"]}: {n} contributions</title><path d="M{x} {y-h} l7 -5 12 3 -7 5z" fill="{col}"/><path d="M{x} {y-h}v{h+5}l12 3v-{h+5}z" fill="{col}" opacity=".65"/><path d="M{x+12} {y-h+3}l7 -5v{h+5}l-7 5z" fill="{col}" opacity=".4"/></g>')
text(30,416,"Top public repositories by stars",17)
for i,n in enumerate(sorted(nodes,key=lambda n:n["stargazerCount"],reverse=True)[:3]):
 text(30,445+i*23,n["name"]+"  •  "+stars(n["stargazerCount"]),14)
text(30,525,"Refreshed "+datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d")+" UTC · GitHub contribution calendar",12)
out.append('</g></svg>'); pathlib.Path("assets/contribution-city.svg").write_text("".join(out),encoding="utf-8")
