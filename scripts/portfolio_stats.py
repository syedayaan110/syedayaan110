"""Generate a self-hosted GitHub SVG from repository and calendar data."""
import datetime as dt
import html
import json
import os
from collections import Counter
from pathlib import Path
from urllib.request import Request, urlopen
QUERY = """query($login:String!,$after:String){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}} repositories(first:50,after:$after,ownerAffiliations:OWNER,isFork:false,privacy:PUBLIC){totalCount pageInfo{hasNextPage endCursor} nodes{name stargazerCount languages(first:100){edges{size node{name}} pageInfo{hasNextPage}}}}}}"""
def fetch():
    after = None
    nodes = []
    while True:
        body = json.dumps({'query': QUERY, 'variables': {'login':'syedayaan110','after':after}}).encode()
        req = Request('https://api.github.com/graphql', data=body, headers={'Authorization':'Bearer '+os.environ['GH_TOKEN'],'Content-Type':'application/json','User-Agent':'portfolio-stats'})
        with urlopen(req, timeout=30) as resp:
            result = json.load(resp)
        if result.get('errors'):
            raise RuntimeError('GitHub GraphQL request failed')
        user = result['data']['user']
        repos = user['repositories']
        nodes.extend(repos['nodes'])
        if not repos['pageInfo']['hasNextPage']:
            return user['contributionsCollection']['contributionCalendar'], nodes
        after = repos['pageInfo']['endCursor']

def render(calendar, repos, today):
    days = {dt.date.fromisoformat(d['date']):d['contributionCount'] for w in calendar['weeks'] for d in w['contributionDays'] if dt.date.fromisoformat(d['date']) <= today}
    cursor = today if days.get(today, 0) else today-dt.timedelta(days=1)
    streak = 0
    while days.get(cursor, 0)>0:
        streak += 1
        cursor -= dt.timedelta(days=1)
    langs = Counter()
    for repo in repos:
        if repo['name'] == 'syedayaan110':
            continue
        if repo['languages']['pageInfo']['hasNextPage']:
            raise RuntimeError('Language results incomplete')
        for edge in repo['languages']['edges']:
            langs[edge['node']['name']] += edge['size']
    total = sum(langs.values())
    stars = sum(r['stargazerCount'] for r in repos)
    parts = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 270" role="img" aria-label="GitHub activity statistics"><rect x="1" y="1" width="958" height="268" rx="16" fill="#101b30" stroke="#34445c"/><g font-family="Arial,sans-serif" fill="#f0f5ff">']
    def t(x,y,s,size=16,color='#f0f5ff'):
        parts.append(f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}">{html.escape(str(s))}</text>')
    t(30,37,'GITHUB ACTIVITY',16,'#81e5de')
    t(30,80,calendar['totalContributions'],30)
    t(30,103,'Calendar contributions',15,'#b5c5da')
    t(270,80,streak,30)
    t(270,103,'Current streak (days)',15,'#b5c5da')
    t(30,148,len(repos),26)
    t(30,169,'Public non-fork repos',15,'#b5c5da')
    t(270,148,stars,26)
    t(270,169,'Stars on those repos',15,'#b5c5da')
    t(540,37,'LANGUAGES BY CODE BYTES',16,'#81e5de')
    for i,(name,n) in enumerate(langs.most_common(4)):
        y=68+i*36
        pct=n/total*100 if total else 0
        t(540,y,name,14)
        t(875,y,f'{pct:.1f}%',14)
        parts.append(f'<rect x="540" y="{y+7}" width="310" height="7" rx="3" fill="#34445c"/><rect x="540" y="{y+7}" width="{310*pct/100:.2f}" height="7" rx="3" fill="#62d9d0"/>')
    t(30,222,'Updated '+today.isoformat()+' UTC · calendar streak within API history',14,'#b5c5da')
    t(30,246,'Language bytes exclude profile repository · not a skill ranking',14,'#b5c5da')
    parts.append('</g></svg>')
    return ''.join(parts)

if __name__ == '__main__':
    cal, repos = fetch()
    out = render(cal, repos, dt.datetime.now(dt.timezone.utc).date())
    Path('assets/portfolio-stats.svg').write_text(out,encoding='utf-8')
