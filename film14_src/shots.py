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
T = 'DAY 3'
s(T,'ELI','tunnel','night',"The dead don't need to breathe. I found that out inside the shark tunnel.", zw=3, a=['eli@560!','mia@720!'], style=TENSE, gap=.2)
s(T,'ELI','tunnel','night',"Past the sharks, something was walking along the bottom of the tank. Toward the glass.", zw=4, zwalk=1, style=SCARED, gap=.2)
s(T,'ELI','tunnel','night',"It put its hand on the glass. And the glass cracked.", zw=1, crack=1, sfx=['glass'], cam='in', style=SCARED, gap=.9, hush=1)
s(T,'MIA','tunnel','night',"Eli! Run!", a=['mia@700>>1300','eli@560!'], zw=3, crack=1, style='screaming, panicked girl', gap=.3)
s(T,'ELI','aqext','day',"My name is Eli. And this is how we got trapped inside the Harbor City Aquarium.", z=0, bus=1, gap=.4)

# ================= DAY 1 =================
T = 'DAY 1 · 9:30 AM'
s(T,'ELI','aqext','day',"Day one. A school field trip. Twenty three kids, one teacher, and a very long bus ride.", bus=1, a=['eli@500','mia@660'])
s(T,'ELI','lobby','day',"Mia sat next to me. She has an opinion about every fish. And every person.", a=['eli@460','mia@640<'])
s(T,'MIA','lobby','day',"That whale skeleton is fake. Real whales have way more ribs.", a=['eli@460','mia@640<'], talk='mia', style='confident, funny girl')
s(T,'ELI','lobby','day',"It was real. Our guide was Dr. Reyes, a marine biologist who talked to sharks like they were her kids.", a=['eli@400','mia@540','reyes@860<'])
s(T,'REYES','bigtank','day',"The main tank holds two million liters of seawater. And eleven sharks. Say hi, everyone.", a=['reyes@900<','eli@400','mia@560'], talk='reyes', style='warm, excited scientist')
note(T,'day',"The tunnel walls are clear acrylic, about thirty centimeters thick. Strong enough to hold back a whole ocean.", ['ACRYLIC WALL:','30 CM THICK.'])
s(T,'ELI','tunnel','day',"We walked through the shark tunnel. A shark swam right over my head. Mia screamed. I screamed louder.", a=['eli@500>800','mia@680>980'], sharks=2)
s(T,'REYES','tunnel','day',"Sharks can feel electricity. Every living thing gives off a tiny electric field. Even your heartbeat.", a=['reyes@860<','eli@500','mia@660'], sharks=2, talk='reyes', style='excited, teaching kids')
note(T,'day',"Sharks have tiny gel filled pores on their snouts that sense electric fields from other animals.", ['SHARKS SENSE','ELECTRICITY.'])
s(T,'ELI','touch','day',"In the touch pool, Mia held a starfish. It had four arms instead of five.", a=['mia@560','eli@400'], star=1)
s(T,'REYES','touch','day',"It lost one. It will grow it back. Starfish can regrow a whole arm in about a year.", a=['reyes@800<','mia@560','eli@400'], talk='reyes', star=1, style='warm scientist')
s(T,'MIA','touch','day',"Can it grow me a new math test?", a=['mia@560^','eli@400','reyes@800<'], talk='mia', style='deadpan joke')
T = 'DAY 1 · 11:52 AM'
s(T,'ELI','tunnel','day',"Then every phone in the tunnel buzzed at once.", a=['eli@560!','mia@720!'], sharks=1, sfx=['alarm'], cam='in')
s(T,'PA','lobby','day',"Attention. The aquarium is now closed. For your safety, stay inside. Do not go near the harbor.", vfx='radio', style='calm man on a building intercom', shutter=0)
s(T,'ELI','aqext','day',"Out the window, people were walking up out of the harbor. Out of the water. Dripping. Slowly.", z=8, zm=-10, pier=1)
s(T,'ELI','lobby','day',"Hank, the security guard, slammed the steel shutters down over the front doors.", a=['hank@700^'], shutter='down', sfx=['slam','slam'], shake=1)
s(T,'HANK','lobby','day',"Nobody goes out. Nobody comes in. Not until the army shows up.", a=['hank@700<','eli@400!'], shutter=1, talk='hank', style='gruff, loud security guard')
s(T,'ELI','lobby','day',"Our teacher had gone out to the bus. Five minutes earlier. She never came back.", shutter=1, a=['eli@500!','mia@660<'], gap=P, hush=1)
s(T,'ELI','lobby','day',"We tried calling home. Every line was busy. Then the phones lost signal completely.", a=['eli@420!','mia@600<'], shutter=1, phone=1)
s(T,'HANK','pump','day',"Got the harbor patrol on the radio. Boats are coming. Three days, maybe four. We hold on till then.", a=['hank@760<','eli@420'], talk='hank', fuel=1, radio=1, style='gruff but hopeful')
s(T,'ELI','lobby','dusk',"Three days. Twenty three kids. One guard, one scientist, and a building full of fish.", a=['eli@400','mia@560','reyes@760<','hank@920<'], shutter=1)

# ================= DAY 1 NIGHT =================
T = 'DAY 1 · 11:00 PM'
s(T,'ELI','lobby','night',"That night, twenty three kids slept under a whale skeleton. Nobody really slept.", kids=1, shutter=1, style=TENSE)
s(T,'ELI','aqext','night',"Outside, they stood on the pier and stared at the building. Hundreds of them.", z=10, zm=0, pier=1)
s(T,'MIA','lobby','night',"Eli. Why aren't they coming in?", a=['eli@500','mia@660<'], kids=1, shutter=1, talk='mia', style='scared whisper')
s(T,'ELI','lobby','night',"I didn't know yet. Dr. Reyes did. She was staring at the main tank. All night.", a=['reyes@900<'], kids=1, shutter=1, gap=.6)

# ================= DAY 2 =================
T = 'DAY 2'
s(T,'ELI','cafe2','day',"Day two. The cafe had chips, ice cream, and four boxes of fish shaped crackers. Mia found that hilarious.", a=['eli@400','mia@620<'])
s(T,'ELI','cafe2','day',"Water was the real problem. The taps were dead. And all around us, millions of liters of seawater.", a=['eli@400!','mia@620<'], tap=1)
note(T,'day',"Never drink seawater. Your kidneys need more water to flush out the salt than you just drank.", ['SEAWATER','MAKES YOU THIRSTIER.'])
s(T,'REYES','jelly','day',"But the rainforest exhibit has fresh water. For the frogs. We just boil it first.", a=['reyes@800<','eli@420','mia@580'], talk='reyes', style='calm, smart, reassuring')
note(T,'day',"To make water safe, bring it to a rolling boil for one full minute. Then let it cool.", ['ROLLING BOIL.','1 MINUTE.'])
s(T,'ELI','jelly','day',"To get there, we had to cross the jellyfish room. Dark. Blue. Beautiful. And one tank was broken.", a=['eli@420','mia@580'], spill=1)
s(T,'ELI','jelly','day',"Mia stepped on a jellyfish on the wet floor. Through her sneaker.", a=['mia@580!','eli@420!'], spill=1, sfx=['scream'], shake=1)
note(T,'day',"For many jellyfish, vinegar stops the stingers that haven't fired yet. Rinsing with fresh water can make them fire.", ['VINEGAR. NOT FRESH WATER.'])
s(T,'MIA','jelly','day',"I am never touching another fish. Ever. Write that down.", a=['mia@580<','eli@420','reyes@800<'], talk='mia', style='in pain, joking anyway')
s(T,'ELI','jelly','day',"Dr. Reyes found vinegar in the staff kitchen. Mia was fine. Mad, but fine.", a=['mia@580','eli@420','reyes@800<'])
s(T,'ELI','penguin','day',"On the way back, we passed the penguins. Usually they fight over fish. Today they were all on the highest rock.", peng=1, a=['eli@300','mia@460'])
s(T,'REYES','penguin','day',"Penguins climb high when there's a predator in the water. They feel safer out of reach.", a=['reyes@760<','eli@300','mia@460'], peng=1, talk='reyes', style='uneasy, thoughtful')
s(T,'HERO','penguin','day',"What predator? The pool's empty.", a=['eli@300^','reyes@760<'], peng=1, talk='eli', style='confused kid')
s(T,'ELI','penguin','day',"Dr. Reyes didn't answer. She looked at the water for a long time. Then she walked away fast.", a=['reyes@760>>1300'], peng=1, gap=.5)
s(T,'ELI','lobby','dusk',"That evening, Mia and I made a chart. Who gets water. Who keeps watch. Who checks the doors.", a=['eli@420','mia@600<'], kids=1, shutter=1)
s(T,'MIA','lobby','dusk',"You're on watch at two A M. Don't fall asleep. And don't be weird.", a=['eli@420','mia@600<'], talk='mia', kids=1, shutter=1, style='bossy, joking')

# ================= DAY 2 NIGHT =================
T = 'DAY 2 · 10:00 PM'
s(T,'ELI','pump','night',"That night, Hank took me to the life support room. Pipes, pumps, and one big diesel generator.", a=['hank@760<','eli@420'], fuel=.9, style=TENSE)
s(T,'HANK','pump','night',"These pumps keep the fish alive. Oxygen, filters, all of it. If they stop, the big tank has a few hours.", a=['hank@760<','eli@420'], talk='hank', fuel=.9, style='serious, low voice')
s(T,'HANK','pump','night',"Fuel tank's full. Thirty days. After that, we're all eating fish crackers in the dark.", a=['hank@760<','eli@420'], talk='hank', fuel=.9, style='dry joke, tired')
s(T,'ELI','pump','night',"On the wall, a map of the building. And a pipe I'd never noticed. From the main tank. To the harbor.", map=1, a=['eli@420!'], zoomx=900, zoomy=330, zooms=1.6)
s(T,'REYES','pump','night',"That's the intake. The tank breathes the harbor. Seawater in, through a steel grate.", a=['reyes@600<','eli@420'], talk='reyes', map=1, style='quiet, worried scientist')
s(T,'HERO','pump','night',"And if the grate breaks?", a=['eli@420^','reyes@600<'], talk='eli', style='scared kid, quiet', gap=.6)
s(T,'ELI','pump','night',"Nobody answered.", a=['eli@420!','reyes@600<','hank@760<'], cam='in', gap=1.0, hush=1)

# ================= DAY 3 =================
T = 'DAY 3 · 2:10 AM'
s(T,'ELI','lobby','night',"Day three. Two A M. I woke up because the building was humming. Low. Like a giant breathing.", kids=1, shutter=1, sfx=['buzz'], style=TENSE)
s(T,'ELI','bigtank','night',"I walked to the main tank. All eleven sharks were pressed into one corner. Hiding.", a=['eli@500!'], sharks=3, hide=1)
note(T,'night',"Sharks usually take one test bite, then let go if the taste is wrong. These sharks didn't even try.", ['SHARKS TEST BITE.','THESE ONES HID.'])
s(T,'ELI','bigtank','night',"Then I saw them. Walking slowly over the sand at the bottom of the tank. No bubbles. No air.", zw=5, zwalk=1, sharks=3, hide=1, cam='in', gap=.5, hush=1)
s(T,'ELI','bigtank','night',"They didn't come from the doors. They came through the intake pipe. From the harbor.", zw=5, zwalk=1, a=['eli@500!'])
s(T,'ELI','tunnel','night',"I ran to wake Mia. The fastest way back was through the tunnel.", a=['eli@200>>1200'], zw=2, sfx=['steps'])
s(T,'ELI','tunnel','night',"Halfway through, they turned toward me. From both sides of the glass.", zw=5, zwalk=1, a=['eli@640!'], style=SCARED, gap=.5)
s(T,'ELI','tunnel','night',"And that's where you came in. One hand on the glass. One crack.", zw=1, crack=1, a=['eli@640!','mia@800!'], sfx=['glass'], cam='in', gap=.7, hush=1)
s(T,'REYES','tunnel','night',"Both of you! Out! I'm closing the flood doors!", a=['reyes@1150<','eli@640!','mia@800!'], crack=2, talk='reyes', style='shouting, urgent')
s(T,'ELI','tunnel','night',"Every aquarium tunnel has steel flood doors at each end. In case the glass ever fails.", crack=2, leak=1, a=['eli@500>>1200','mia@660>>1250'], sfx=['spray'])
s(T,'ELI','tunnel','night',"The crack spread like a spider web. Water sprayed across the floor.", crack=3, leak=1, zw=3, phys='spray', sfx=['glass','spray'], shake=1)
s(T,'ELI','lobby','night',"We dove through the door. It slammed shut behind us. Hank spun the wheel until it locked.", a=['eli@500!','mia@660!','hank@860<^'], flood=1, sfx=['slam'], shake=1)
s(T,'ELI','lobby','night',"Through the little window, the tunnel filled with water. And with them.", flood=1, window=1, zw=3, cam='in', gap=P, hush=1)

# ================= CLIFFHANGER =================
T = 'DAY 3 · 2:40 AM'
s(T,'ELI','lobby','night',"We were safe. For about five minutes.", kids=1, shutter=1, gap=.6)
s(T,'HANK','pump','night',"Kid. Come look at this.", a=['hank@760<','eli@420'], talk='hank', fuel=.9, style='quiet, shocked')
s(T,'ELI','pump','night',"The fuel gauge. Yesterday it said thirty days. Now the needle was moving. You could watch it drop.", fuel='drop', a=['eli@420!','hank@760<!'], cam='in')
s(T,'ELI','pump','night',"The fuel valve was wide open. Diesel all over the floor. Somebody had opened it. On purpose.", fuel='drop', valve=1, a=['eli@420!'], gap=.6, hush=1)
s(T,'ELI','pump','night',"And there was only one other person awake that night.", a=['eli@420!'], fuel='drop', cam='in', gap=.6, hush=1)
s(T,'ELI','lobby','night',"Dr. Reyes was standing by the main tank. Hiding her left hand behind her back.", a=['reyes@860<'], dark=.4, gap=1.0, hush=1)
s(T,'ELI','card','night',"Next episode. Who opened the valve? And what happened to the grate?", lines=['EPISODE 2:','WHO OPENED','THE VALVE?'], head='NEXT TIME', gap=.5)
s('','ELI','card','night',"Subscribe so you don't miss episode two. And tell me. Who do you think opened it?", lines=['WHO OPENED IT?','HANK? REYES? MIA?'], head='COMMENTS', gap=1.4)

for _sh in S:
    if _sh['o'].get('z'): _sh['o'].setdefault('zk','pax')
import re as _re
_prev=None; _run=0
for _sh in S:
    _bg=_sh['bg']
    _run = _run+1 if _bg==_prev else 0
    _prev=_bg
    if _bg in ('tunnel','bigtank','lobby','aqext','cafe2','jelly','pump') and _run % 2 == 1 and 'zoomx' not in _sh['o']:
        _a=_sh['o'].get('a',[])
        _xs=[int(_re.match(r'[a-z]+@(-?\d+)',x).group(1)) for x in _a if _re.match(r'[a-z]+@(-?\d+)',x) and '>' not in x]
        _sh['o']['zoomx'] = sum(_xs)/len(_xs) if _xs else 640
        _sh['o']['zoomy'] = 470 if _xs else 400
        _sh['o']['zooms'] = 1.4
