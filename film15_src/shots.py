S = []
def s(tag, sp, bg, mood, text, **o):
    o.setdefault('pre', .1)
    S.append(dict(day=tag, sp=sp, bg=bg, pal=mood, text=text, o=o))
def note(tag, mood, text, lines, **o):
    s(tag, 'ELI', 'card', mood, text, lines=lines, head='SURVIVAL NOTES', **o)
P = .9
TENSE = 'quiet, tense young storyteller, gripping'
SCARED = 'scared whisper, breathing fast'

# ================= HOOK =================
T = 'DAY 4 · 4:00 AM'
s(T,'ELI','jelly','night',"At four in the morning, the generator died. After that, the only light in the building came from the jellyfish.", blackout=1, a=['eli@420!','mia@580!'], style=TENSE, gap=.3)
s(T,'ELI','lab','night',"And somewhere in the dark, something was knocking. From inside the pipes.", hatch=1, blackout=1, a=['eli@420!'], sfx=['knock'], style=SCARED, gap=.3, hush=1)
s(T,'MIA','lab','night',"Eli. It's getting closer.", hatch=1, blackout=1, a=['eli@420!','mia@580<!'], talk='mia', style='scared whisper', gap=.4)
s(T,'ELI','aqext','night',"This is episode two. And this time, we had to go outside.", pier=1, z=8, zm=0, gap=.5)

# ================= RECAP =================
T = 'PREVIOUSLY'
s(T,'ELI','card','night',"Last time. Twenty three kids trapped in the Harbor City Aquarium. They came in through the intake pipe.", lines=['TRAPPED.','THEY CAME','THROUGH THE PIPE.'], head='PREVIOUSLY')
s(T,'ELI','card','night',"Somebody opened the fuel valve on purpose. And Dr. Reyes was hiding her left hand.", lines=['WHO OPENED','THE VALVE?'], head='PREVIOUSLY', gap=.5)

# ================= DAY 3 NIGHT =================
T = 'DAY 3 · 2:45 AM'
s(T,'ELI','bigtank','night',"I walked up to her. My legs were shaking. I asked her to show me her hand.", sharks=3, hide=1, a=['eli@420','reyes@760<'], style=TENSE)
s(T,'REYES','bigtank','night',"It's a cut, Eli. Not a bite. Look at it.", sharks=3, hide=1, a=['eli@420!','reyes@760<'], talk='reyes', style='tired, calm, a little hurt')
s(T,'ELI','bigtank','night',"A long straight cut across her palm. Wrapped in a gift shop T-shirt. Straight. Not teeth.", sharks=3, hide=1, a=['eli@420','reyes@760<'])
s(T,'REYES','bigtank','night',"I went down to check the intake grate. The bars are bent. Something has been pulling on them for days.", sharks=3, hide=1, zw=2, zwalk=1, a=['eli@420!','reyes@760<'], talk='reyes', style='quiet, worried scientist')
s(T,'HERO','bigtank','night',"Then who opened the valve?", sharks=3, hide=1, a=['eli@420^','reyes@760<'], talk='eli', style='scared kid, quiet')
s(T,'REYES','bigtank','night',"Not me. I was underwater when it happened.", sharks=3, hide=1, a=['eli@420','reyes@760<'], talk='reyes', style='firm, quiet', gap=.6)
s(T,'HANK','pump','night',"Valve's closed. We lost most of it. Two days of fuel. Maybe less.", fuel=.35, a=['hank@760<','eli@420','reyes@560'], talk='hank', style='gruff, tired, angry')
s(T,'HANK','pump','night',"And you, doc. You sleep where I can see you.", fuel=.35, a=['hank@760<','reyes@560!'], talk='hank', style='low, suspicious', cam='in', gap=.6)

# ================= DAY 3 MORNING =================
T = 'DAY 3 · 8:00 AM'
s(T,'ELI','pump','day',"In the morning, Mia and I went back to the pump room. The diesel was still all over the floor.", fuel=.35, valve=1, prints=1, a=['eli@420','mia@600<'])
note(T,'day',"A fuel spill stays slippery for days. Cover it with sand or cat litter to soak it up. Never use a lighter near it.", ['SAND ON THE SPILL.','NO FLAMES.'])
s(T,'ELI','pump','day',"And in the diesel, there were footprints. Big. Flat. Wet. With sand in them.", fuel=.35, valve=1, prints=1, a=['eli@420!'], zoomx=520, zoomy=600, zooms=1.6)
s(T,'MIA','pump','day',"Those aren't shoes. Those are flippers. Who wears flippers to a zombie apocalypse?", fuel=.35, prints=1, a=['eli@420','mia@600<'], talk='mia', style='confident, funny girl, nervous')
s(T,'ELI','dive','day',"We followed them down the hall. To a door that said, staff only. Dive locker.", a=['eli@300','mia@460'])
s(T,'ELI','dive','day',"Five hooks for wetsuits. Four suits. And on the board, one name. Night diver. Walt.", board=1, a=['eli@300!','mia@460'], zoomx=860, zoomy=330, zooms=1.5)
s(T,'REYES','dive','day',"Walt cleans the main tank at night. He was in the water when it started. I thought he got out.", board=1, a=['reyes@900<','eli@300','mia@460'], talk='reyes', style='shaken, quiet')
s(T,'HANK','dive','day',"Nobody has seen Walt in three days.", board=1, a=['hank@1040<','reyes@900<','eli@300'], talk='hank', style='gruff, serious', gap=.5)
s(T,'HERO','dive','day',"So he's been in here. The whole time. With us.", board=1, a=['eli@300!','mia@460!'], talk='eli', style='scared kid, quiet', gap=.6)
s(T,'REYES','dive','day',"They don't think. They repeat. Walt drained the fuel tank every Friday, for the service truck.", board=1, a=['reyes@900<','eli@300','mia@460'], talk='reyes', style='quiet, thinking out loud')
s(T,'ELI','dive','day',"I looked at my watch. It was Friday.", board=1, a=['eli@300!'], cam='in', gap=P, hush=1)

# ================= DAY 3 AFTERNOON =================
T = 'DAY 3 · 1:00 PM'
s(T,'HANK','pump','day',"Harbor patrol says the boats are stuck. Two more days. We don't have two days.", fuel=.3, radio=1, a=['hank@760<','eli@420'], talk='hank', style='gruff, worried')
s(T,'ELI','aqext','day',"But we had one chance. The aquarium's research boat. Tied to the pier. Full tank of diesel.", pier=1, boat=1, z=8, zm=0)
s(T,'ELI','aqext','day',"Forty meters away. Through a crowd of them.", pier=1, boat=1, z=12, zm=0, cam='in', gap=.5)
s(T,'HANK','lobby','day',"Lights off. Every exhibit. Only the pumps stay on. We save every drop.", shutter=1, kids=1, a=['hank@760<','eli@420','mia@580'], talk='hank', style='gruff, giving orders')
s(T,'ELI','lab','day',"That afternoon, Mia found Pearl. The octopus in the back lab. Her tank was empty. Again.", oct='out', a=['eli@380','mia@540'])
s(T,'REYES','lab','day',"She does that. She climbs out, eats the crabs next door, and climbs back in.", oct='out', a=['reyes@860<','eli@380','mia@540'], talk='reyes', style='warm, almost laughing')
note(T,'day',"An octopus has no bones. It can squeeze through any gap bigger than its beak.", ['NO BONES.','ANY GAP > BEAK.'])
s(T,'ELI','lab','day',"Pearl was sitting on the floor drain. The drain that goes straight out to the harbor.", oct='drain', a=['eli@380!','mia@540'], zoomx=700, zoomy=560, zooms=1.6)
note(T,'day',"In 2016, an octopus named Inky escaped an aquarium in New Zealand. Through a drainpipe. All the way to the ocean.", ['INKY ESCAPED','THROUGH A DRAIN.'])
s(T,'MIA','lab','day',"No. You are not crawling through a pipe because an octopus did it.", oct='drain', a=['eli@380','mia@540<'], talk='mia', style='bossy, scared')
s(T,'HERO','lab','day',"It worked for her.", oct='drain', a=['eli@380^','mia@540<'], talk='eli', style='kid, trying to sound brave', gap=.6)

# ================= DAY 3 NIGHT =================
T = 'DAY 3 · 11:30 PM'
s(T,'REYES','lab','night',"The pipe is one meter wide. Hank won't fit. I will.", hatch=0, a=['reyes@860<','hank@1040<','eli@380'], talk='reyes', style='calm, decided')
s(T,'ELI','lab','night',"Two of us had to go. Someone small enough for the pipe. And someone who knew the boat. Me and Dr. Reyes.", a=['reyes@860<','eli@380','mia@540'])
s(T,'MIA','lab','night',"Take the walkie. If you die, I'm keeping your hoodie.", a=['mia@540<','eli@380'], talk='mia', style='joking, voice shaking')
note(T,'night',"Cold water pulls heat from your body about twenty five times faster than air. Stay out of it when you can.", ['WATER STEALS HEAT','25X FASTER.'])

# ================= DAY 4 · THE PIPE =================
T = 'DAY 4 · 3:10 AM'
s(T,'ELI','pipe','night',"The pipe was dark, and cold, and full of harbor water up to my knees.", a=['eli@560','reyes@760'], style=TENSE)
s(T,'ELI','pipe','night',"Every few meters, something brushed my leg. I told myself it was seaweed.", a=['eli@560!','reyes@760'], style=SCARED)
s(T,'REYES','pipe','night',"Don't stop. Eighty more meters.", a=['eli@560','reyes@760'], talk='reyes', style='whisper, urgent', vfx='whisper')
s(T,'ELI','dock','night',"Then a grate. Then the night air. We were under the pier. And above us, footsteps. Hundreds of them.", boat=1, under=1, a=['eli@520!','reyes@700'], style=TENSE, gap=.4)
s(T,'ELI','dock','night',"All of them were facing the aquarium. Not one of them looked down.", boat=1, under=1, a=['eli@520!','reyes@700<'], cam='in')
s(T,'ELI','dock','night',"We climbed onto the research boat. Dr. Reyes opened the fuel tank. And handed me a hand pump.", boat=1, z=6, zm=0, a=['eli@560','reyes@740<'], cans=1)
note(T,'night',"Never start a fuel siphon with your mouth. One breath of diesel can burn your lungs. Use a hand pump.", ['NEVER SIPHON','BY MOUTH.'])
s(T,'ELI','dock','night',"Two cans. Full. That was ten hours of power. Maybe twelve.", boat=1, z=6, zm=0, a=['eli@560','reyes@740<'], cans=2)
s(T,'ELI','dock','night',"Then one of them turned around. He was wearing a wetsuit.", boat=1, z=6, zm=0, a=['eli@560!','reyes@740!','zwalt@1150>900'], cam='in', gap=.4, hush=1)
s(T,'REYES','dock','night',"Walt. It's me. It's Ana.", boat=1, z=6, zm=0, a=['eli@560!','reyes@740!','zwalt@900>820'], talk='reyes', style='whisper, heartbroken', gap=.5)
s(T,'ELI','dock','night',"He didn't stop. And behind him, the rest of the pier started to turn.", boat=1, z=10, zm=-30, a=['eli@560!','reyes@740!','zwalt@820>760'], sfx=['steps'], shake=1)
s(T,'REYES','dock','night',"Eli! The pipe! Go!", boat=1, z=10, zm=-60, a=['eli@560>>100','reyes@740>>200','zwalt@760>600'], talk='reyes', style='shouting, urgent')

# ================= DAY 4 · BLACKOUT =================
T = 'DAY 4 · 4:00 AM'
s(T,'ELI','pipe','night',"We ran back through the pipe, dragging the cans. Behind us, something splashed into the water.", a=['eli@200>>1100','reyes@40>>1000'], sfx=['spray'], style=SCARED)
s(T,'ELI','jelly','night',"We came up in the lab just as the generator coughed and died. Every light went out.", blackout=1, a=['eli@420!','reyes@600!'], sfx=['buzz'], gap=.4, hush=1)
note(T,'night',"Crystal jellyfish glow green. Scientists borrowed that glowing protein to light up living cells. It won a Nobel Prize.", ['THE GLOW','WON A NOBEL PRIZE.'])
s(T,'ELI','lab','night',"Hank filled the generator by flashlight. And the knocking in the pipe got louder.", hatch=1, blackout=1, a=['hank@860<','eli@420!'], sfx=['knock'], hush=1)
s(T,'MIA','lab','night',"Eli. It's getting closer.", hatch=1, blackout=1, a=['eli@420!','mia@580<!'], talk='mia', style='scared whisper')
s(T,'HANK','lab','night',"Come on, come on. Start.", hatch=1, blackout=1, a=['hank@860<','eli@420!'], talk='hank', style='gruff, desperate, under his breath')
s(T,'ELI','lab','night',"The generator roared. The lights came back. And the drain hatch bulged. Once. Twice.", hatch=2, a=['hank@860<!','eli@420!','reyes@600!'], sfx=['enginestart','slam'], shake=1)
s(T,'ELI','lab','night',"Hank bolted it shut. Four bolts. The knocking stopped.", hatch=3, a=['hank@760<','eli@420','reyes@600'], gap=P, hush=1)

# ================= CLIFFHANGER =================
T = 'DAY 4 · 5:00 AM'
s(T,'ELI','lobby','night',"We had fuel. We had light. For the first time in three days, I thought we were going to make it.", kids=1, shutter=1, a=['eli@420','mia@580<'], gap=.4)
s(T,'MIA','lobby','night',"Twenty one. Twenty two. Eli, I count twenty two.", kids=1, shutter=1, a=['eli@420','mia@580<!'], talk='mia', style='counting, then scared')
s(T,'ELI','lobby','night',"Noah's sleeping bag was empty. And still wet.", kids=1, shutter=1, a=['eli@420!'], cam='in', gap=.5, hush=1)
s(T,'ELI','lobby','night',"Wet footprints led across the lobby. Small ones. To the flood door of the shark tunnel.", flood=1, window=1, prints=1, a=['eli@420!','mia@580!'])
s(T,'ELI','lobby','night',"The wheel on the door was turning. Slowly. From our side.", flood=1, window=1, wheel=1, a=['eli@420!','mia@580!'], cam='in', gap=1.0, hush=1)
s(T,'ELI','card','night',"Next episode. Where is Noah? And who is opening the doors?", lines=['EPISODE 3:','WHO IS OPENING','THE DOORS?'], head='NEXT TIME', gap=.5)
s('','ELI','card','night',"Subscribe so you don't miss episode three. And tell me. Was it Noah? Or something wearing his shoes?", lines=['WAS IT NOAH?','COMMENT BELOW.'], head='COMMENTS', gap=1.4)

for _sh in S:
    if _sh['o'].get('z'): _sh['o'].setdefault('zk','pax')
import re as _re
_prev=None; _run=0
for _sh in S:
    _bg=_sh['bg']
    _run = _run+1 if _bg==_prev else 0
    _prev=_bg
    if _bg in ('tunnel','bigtank','lobby','aqext','cafe2','jelly','pump','dive','lab','dock') and _run % 2 == 1 and 'zoomx' not in _sh['o']:
        _a=_sh['o'].get('a',[])
        _xs=[int(_re.match(r'[a-z]+@(-?\d+)',x).group(1)) for x in _a if _re.match(r'[a-z]+@(-?\d+)',x) and '>' not in x]
        _sh['o']['zoomx'] = sum(_xs)/len(_xs) if _xs else 640
        _sh['o']['zoomy'] = 470 if _xs else 400
        _sh['o']['zooms'] = 1.4
for _sh in S:
    if _sh['bg']=='dock' and _sh['o'].get('z'): _sh['o'].setdefault('zr',[900,1250])
