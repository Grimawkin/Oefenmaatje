/* Oefenmaatje — zelfstandig, offline muziektheorie-naslagwerk. */
(function(){
'use strict';
const categories=[
 ['notation','Notenschrift','Sleutels, noten en tekens'],
 ['rhythm','Tempo & ritme','Puls, maat en tijd'],
 ['dynamics','Dynamiek','Sterkte en klank'],
 ['articulation','Articulatie','Aanzet, lengte en verbinding'],
 ['harmony','Harmonieleer','Intervallen en akkoorden'],
 ['scales','Toonladders','Toonsoorten en toonstelsels'],
 ['intonation','Intonatie','Stemmen en samenklank'],
 ['brass','Brassband & speelpraktijk','Instrumenten en samenspel'],
 ['terms','Muziektermen','Aanwijzingen in de partituur']
];
// categorie | begrip | zoektermen | betekenis | praktijkvoorbeeld | teken | luistervoorbeeld (MIDI, eventueel akkoord)
const raw=`
notation|Notenbalk|staff stave|Vijf lijnen en vier tussenruimten waarop de toonhoogte wordt genoteerd.|Lees de lijnen in combinatie met de sleutel.
notation|G-sleutel|vioolsleutel treble clef solsleutel|De krul wijst de g op de tweede lijn van onder aan.|De meeste brassbandpartijen staan in de g-sleutel.|𝄞
notation|F-sleutel|bassleutel bass clef|De twee stippen omsluiten de f op de vierde lijn van onder.|Bassen en trombones lezen soms in f-sleutel, gewoonlijk op klinkende hoogte.|𝄢
notation|C-sleutel|altsleutel tenorsleutel|De middelste inkeping wijst de centrale c aan.|Komt vooral voor bij altviool en sommige trombone- of fagotpartijen.|𝄡
notation|Hulplijn|ledger line|Een kort extra lijntje boven of onder de notenbalk.|De centrale c in g-sleutel ligt op een hulplijn onder de balk.
notation|Kruis|sharp fis cis dis|Verhoogt de betreffende noot met een halve toon.|Een f met kruis wordt fis.|♯
notation|Mol|flat bes es as|Verlaagt de betreffende noot met een halve toon.|Een b met mol wordt bes.|♭
notation|Herstellingsteken|naturel natural|Heft een voorafgaande verhoging of verlaging op.|Een bes wordt weer b wanneer een herstellingsteken verschijnt.|♮
notation|Dubbelkruis|double sharp|Verhoogt een noot met twee halve tonen.|Fisis klinkt op een gelijkzwevend instrument hetzelfde als g.|𝄪
notation|Dubbelmol|double flat|Verlaagt een noot met twee halve tonen.|Beses klinkt gelijkzwevend hetzelfde als a.|𝄫
notation|Voortekening|sleuteltekens key signature|Kruisen of mollen aan het begin van de balk die voor de aangegeven notennamen in alle octaven gelden.|Controleer ze vóór je begint te spelen.
notation|Toevallig voorteken|accidental|Een teken vóór een noot dat normaal binnen dezelfde maat voor dezelfde toonhoogte en hetzelfde octaaf blijft gelden.|Na de maatstreep geldt weer de voortekening, behalve bij een overgebonden noot.
notation|Octaafteken|8va 8vb ottava|Geeft aan dat noten een octaaf hoger (8va) of lager (8vb) klinken dan genoteerd.|Volg de stippellijn totdat deze eindigt.|8va
notation|Maatstreep|barline|Scheiding tussen twee maten.|Een dubbele maatstreep kan een sectieovergang markeren.
notation|Herhalingsteken|repeat reprise|Geeft aan welk gedeelte opnieuw gespeeld moet worden.|Let op eerste en tweede huisjes bij het herhalen.|𝄆 𝄇
notation|Prima volta / seconda volta|eerste tweede huisje|Verschillende afsluitingen bij opeenvolgende uitvoeringen van een passage.|Sla bij de tweede keer doorgaans het eerste huisje over.
notation|Da capo|DC D.C. dal capo|Terug naar het begin van het stuk.|Volg daarna eventuele aanwijzingen zoals al Fine.
notation|Dal segno|DS D.S. segno|Terug naar het segnoteken.|Zoek het segno vooraf in je partij.|𝄋
notation|Coda|al coda|Afsluitend gedeelte; een coda-teken kan een sprong aangeven.|Spring pas wanneer de routeaanwijzing dat vraagt.|𝄌
notation|Fine|einde|Het aangegeven eindpunt van een herhalingsroute of stuk.|Stop hier wanneer de aanwijzing al Fine geldt.
rhythm|Puls|beat tel|De regelmatige onderliggende tijdseenheid waarop muziek voortbeweegt.|Tik de puls mee voordat je een lastig ritme speelt.
rhythm|Tempo|snelheid bpm|De snelheid van de puls, vaak aangegeven in slagen per minuut.|Een kwartnoot = 80 betekent 80 kwartnoten per minuut.
rhythm|Maatsoort|time signature metrum|Geeft de organisatie van tellen en notenwaarden aan.|In 4/4 passen vier kwartnoten per maat; in 6/8 vaak twee samengestelde tellen.
rhythm|Tweevoudige maat|2/4 duple|Een maat met twee hoofdtellen.|Een mars in 2/4 heeft vaak een duidelijke één-twee puls.
rhythm|Drievoudige maat|3/4 triple wals|Een maat met drie hoofdtellen.|Voel de eerste tel als hoofdaccent.
rhythm|Vierkwartsmaat|4/4 common time|Vier kwartnoten per maat, vaak met een hoofdaccent op tel één.|Tel 1-2-3-4 zonder de muziek mechanisch te maken.|4/4
rhythm|Alla breve|2/2 cut time|Twee halve noten per maat: de halve noot is de puls.|Denk in twee grote tellen, niet in vier kleine.|2/2
rhythm|Samengestelde maatsoort|6/8 9/8 12/8 compound|Een hoofdtel bestaat uit drie gelijke onderverdelingen.|Tel 6/8 doorgaans in twee gepunte kwartnoten.
rhythm|Onregelmatige maatsoort|5/8 7/8 asymmetrisch|Maatsoort met ongelijke groepen, bijvoorbeeld 2+3 of 2+2+3.|Markeer de groepen in je partij en klap de accenten.
rhythm|Gehele noot|hele noot semibreve|Een notenwaarde gelijk aan vier kwartnoten.|In 4/4 duurt deze één volledige maat.|𝅝
rhythm|Halve noot|minim|Een notenwaarde gelijk aan twee kwartnoten.|Houd de toon twee kwarttellen aan.|𝅗𝅥
rhythm|Kwartnoot|crotchet quarter note|Een vierde van een hele noot.|In 4/4 duurt deze één tel.|♩
rhythm|Achtste noot|achtsten quaver|Een achtste van een hele noot, half zo lang als een kwartnoot.|Tel twee achtsten per kwarttel.|♪
rhythm|Zestiende noot|zestienden semiquaver|Een zestiende van een hele noot.|Verdeel één kwarttel in vier gelijke delen.
rhythm|Rust|rest stilte|Een genoteerde tijdsduur waarin je niet speelt.|Tel een lange rust mee; de muziek loopt door.
rhythm|Punt achter een noot|gepuncteerd gestippeld dotted punt achter de noot|Verlengt de noot met de helft van haar eigen waarde.|Een gepunte kwartnoot duurt drie achtsten.|♩.
rhythm|Overbinding|tie bindboog|Verbindt twee noten van gelijke hoogte tot één aangehouden toon.|Geef de tweede noot geen nieuwe aanzet.
rhythm|Swing|swing feel rechte achtsten|Opeenvolgende achtsten kunnen lang en kort klinken. De verhouding verschilt per tempo en stijl.|Luister naar de ritmesectie. De trioolverdeling in het voorbeeld is een benadering.
rhythm|Hemiool|hemiola drie tegen twee|Zes gelijke noten krijgen tijdelijk een andere accentverdeling, bijvoorbeeld drie groepen van twee in plaats van twee groepen van drie.|Houd de onderverdeling gelijk terwijl je het accent verschuift.
rhythm|Triool|triplet|Drie gelijke delen in de tijd die normaal voor twee van die notenwaarden staat.|Speel drie gelijkmatige achtstentrioolnoten in één kwarttel.|3
rhythm|Duool|duplet|Twee gelijke delen in de tijd die normaal drie van die waarden bevat.|Komt vaak voor in samengestelde maatsoorten.|2
rhythm|Syncopatie|syncope|Een accent of toon die tegen de gewone metrische accentverdeling ingaat.|Blijf de hoofdtel voelen wanneer een noot vóór de tel inzet.
rhythm|Opmaat|anacrusis upbeat|Een onvolledige aanloopmaat vóór de eerste volledige maat.|Tel terug vanaf de eerste hoofdaccenttel.
rhythm|Fermate|fermata orgelpunt|Een teken om een noot of rust langer aan te houden dan de geschreven waarde.|Volg de dirigent voor het loslaten.|𝄐
rhythm|Ritardando|rit ritard vertragen|Geleidelijk langzamer worden.|Houd de onderlinge notenverhoudingen intact.
rhythm|Accelerando|accel versnellen|Geleidelijk sneller worden.|Blijf samen met de dirigent en sectie.
rhythm|A tempo|vorig tempo|Terug naar het vorige tempo na een tijdelijke verandering.|Luister naar de puls bij de herneming.
rhythm|Rubato|tempo rubato|Vrijheid in timing ten dienste van de muzikale expressie.|In een band vraagt dit om gezamenlijke afstemming.
dynamics|Pianissimo|pp zeer zacht|Zeer zacht spelen.|Speel met stabiele lucht en kern, niet met een uitgeknepen klank.|pp
dynamics|Piano|p zacht|Zacht spelen.|Laat de toon toch dragen.|p
dynamics|Mezzo piano|mp halfzacht|Matig zacht spelen.|Verhoud je tot de rol in het akkoord.|mp
dynamics|Mezzo forte|mf halfsterk|Matig sterk spelen.|Houd ruimte over voor een echte forte.|mf
dynamics|Forte|f sterk luid|Sterk spelen.|Gebruik meer lucht zonder de toon te forceren.|f
dynamics|Fortissimo|ff zeer sterk|Zeer sterk spelen.|Luister naar de sectiebalans; harder is niet altijd beter.|ff
dynamics|Crescendo|cresc aanzwellen|Geleidelijk sterker worden.|Verdeel de toename over de hele aangegeven frase.|<
dynamics|Decrescendo|dim diminuendo afnemen|Geleidelijk zachter worden.|Laat de luchtsteun niet wegvallen.|>
dynamics|Sforzando|sfz sf accent|Een plotselinge nadruk op een toon of akkoord.|Maak een duidelijke nadruk zonder te knijpen.|sfz
dynamics|Forte piano|fp|Een sterke aanzet die direct naar zacht gaat.|Oefen het contrast op één lange toon.|fp
dynamics|Subito|sub plotseling|Een onmiddellijke verandering, bijvoorbeeld subito piano.|Voer de verandering direct uit, niet geleidelijk.
dynamics|Morendo|uitsterven|Geleidelijk wegstervend, vaak met minder sterkte en soms vertraging.|Houd de laatste toon gecontroleerd totdat hij verdwijnt.
dynamics|Smorzando|smorz uitdoven|Uitdovend of wegstervend.|Maak de overgang zonder plotseling de lucht af te snijden.
dynamics|Niente|n niets|Naar of vanuit vrijwel geen hoorbaar geluid.|Bouw heel geleidelijk op of af; voorkom een onbedoelde harde aanzet.
articulation|Legato|gebonden slur|Noten zo vloeiend mogelijk met elkaar verbinden.|Verbind de luchtstroom; een nieuwe tongaanzet is alleen nodig als het technisch vereist is.
articulation|Staccato|stacc kort punt puntje boven de noot punt onder de noot|Noten los van elkaar spelen, meestal korter dan de geschreven duur.|Behoud een mooie toon; lengte hangt af van tempo en stijl.|•
articulation|Staccatissimo|zeer kort|Sterker losgemaakt dan staccato, de precieze lengte hangt van de context af.|Maak de aanzet helder en voorkom agressief blazen.|▾
articulation|Tenuto|ten houden streep streepje boven de noot|De toon zijn volle duur geven, soms met lichte nadruk.|Denk aan gedragen lengte, niet automatisch harder.|—
articulation|Accent|accentteken|Een nadruk op een toon, door aanzet, sterkte of timing.|Laat de nadruk passen binnen de frase.|>
articulation|Marcato|markato nadrukkelijk|Gemarkeerd en duidelijk geaccentueerd spelen.|Een duidelijke aanzet betekent niet automatisch een korte toon.|^
articulation|Portato|non legato mezzo staccato|Licht losgemaakte, gedragen noten, tussen legato en staccato in.|Laat een kleine scheiding horen zonder de muzikale lijn te verliezen.
articulation|Slurboog|fraseringsboog legatoboog|Een boog over verschillende noten die verbinding of frasering aanduidt.|Let op het verschil met een overbinding van twee gelijke noten.
articulation|Tongaanzet|tonguing attack|Het gecontroleerd beginnen van een toon met behulp van de tong en lucht.|Oefen een lichte, duidelijke ta- of da-aanzet.
articulation|Dubbele tongslag|dubbeltong dubbel tong tweetong twee tong tweetongslag dubbele tong double tonguing|Afwisselende tongbewegingen, vaak ta-ka, voor snelle articulatie.|Begin langzaam en maak beide aanzetten even helder.
articulation|Drievoudige tongslag|drietong drie tong drietongslag triple tonguing|Een articulatiepatroon met drie aanzetten, bijvoorbeeld ta-ta-ka of ta-ka-ta.|Oefen eerst de gelijkmatige drieledige onderverdeling.
articulation|Fluttertong|flatterzunge flutter tongue|Een rollende tong- of keelbeweging die de toon een trillend effect geeft.|Gebruik dit uitsluitend waar het gevraagd wordt.
articulation|Triller|tr trill|Snelle afwisseling tussen een genoteerde toon en een direct erboven gelegen toonladdertrap, afhankelijk van stijl en voortekens.|Controleer of de bovennoot een hele of halve toon hoger ligt.|tr
articulation|Voorslag|appoggiatura acciaccatura grace note|Een kleine versieringsnoot vóór de hoofdnoot; timing is stijlgebonden.|Stem met de dirigent af waar de hoofdnoot op de tel valt.
articulation|Glissando|gliss glijden|Een glijdende overgang tussen toonhoogten.|Op trombone kan dit met de schuif binnen een natuurtoon; op ventielinstrumenten vraagt het andere technieken.
harmony|Interval|toonafstand|Het verschil in toonhoogte tussen twee noten, benoemd naar letternamen en kwaliteit.|Tel de begin- én eindnoot mee voor de intervalnaam.
harmony|Prime|unisono unison|Twee noten met dezelfde toonhoogte bij een reine prime.|Stem dezelfde klinkende toon samen.||60,60
harmony|Kleine secunde|halve toon m2|Een interval van één halve toon over twee letternamen.|Luister naar c–des.||60,61
harmony|Grote secunde|hele toon M2|Een interval van twee halve tonen over twee letternamen.|C–d is een grote secunde.||60,62
harmony|Kleine terts|m3 minor third|Een interval van drie halve tonen over drie letternamen.|C–es is een kleine terts.||60,63
harmony|Grote terts|M3 major third|Een interval van vier halve tonen over drie letternamen.|C–e is een grote terts.||60,64
harmony|Reine kwart|P4 perfect fourth|Een interval van vijf halve tonen over vier letternamen.|C–f is een reine kwart.||60,65
harmony|Tritonus|overmatige kwart verminderde kwint|Een interval van zes halve tonen; kan verschillend gespeld worden.|C–fis is een overmatige kwart; c–ges een verminderde kwint.||60,66
harmony|Reine kwint|P5 perfect fifth|Een interval van zeven halve tonen over vijf letternamen.|C–g is een reine kwint.||60,67
harmony|Kleine sext|m6 minor sixth|Een interval van acht halve tonen over zes letternamen.|C–as is een kleine sext.||60,68
harmony|Grote sext|M6 major sixth|Een interval van negen halve tonen over zes letternamen.|C–a is een grote sext.||60,69
harmony|Kleine septiem|m7 minor seventh|Een interval van tien halve tonen over zeven letternamen.|C–bes is een kleine septiem.||60,70
harmony|Grote septiem|M7 major seventh|Een interval van elf halve tonen over zeven letternamen.|C–b is een grote septiem.||60,71
harmony|Octaaf|P8|Acht letternamen en bij een rein octaaf twaalf halve tonen; de frequentie verdubbelt.|Speel c en de volgende c.||60,72
harmony|Akkoord|chord samenklank|Een samenklank van meerdere tonen, vaak geordend in tertsen.|Bepaal welke akkoordtoon jij speelt.
harmony|Grondtoon|root|De toon waarop een akkoord is opgebouwd, niet noodzakelijk de laagste klinkende toon.|In een C-majeurakkoord is c de grondtoon.
harmony|Terts|third|De derde toon boven de akkoordgrondtoon.|De terts bepaalt bij gewone drieklanken mede het majeur- of mineurkarakter.
harmony|Kwint|fifth|De vijfde toon boven de akkoordgrondtoon.|Luister hoe de reine kwint versmelt met de grondtoon.
harmony|Majeurdrieklank|groot akkoord major|Grondtoon, grote terts en reine kwint.|C–e–g is een voorbeeld.||60+64+67
harmony|Mineurdrieklank|klein akkoord minor|Grondtoon, kleine terts en reine kwint.|C–es–g is een voorbeeld.||60+63+67
harmony|Verminderde drieklank|diminished dim|Een drieklank met kleine terts en verminderde kwint boven de grondtoon.|C–es–ges is een voorbeeld.||60+63+66
harmony|Overmatige drieklank|aug augmented|Een drieklank met grote terts en overmatige kwint.|C–e–gis is een voorbeeld.||60+64+68
harmony|Dominantseptiemakkoord|V7 dominant seventh|Een majeurdrieklank met kleine septiem, vaak op de vijfde trap.|G–b–d–f wil in C-majeur vaak naar C oplossen.||55+59+62+65
harmony|Omkeerakkoord|inversie ligging|Een akkoord met een andere toon dan de grondtoon in de bas.|E–g–c is de eerste omkering van C-majeur.
harmony|Tonika|tonic eerste trap I|De eerste trap van een toonsoort, vaak het harmonische rustpunt.|In C-majeur is de tonika C.
harmony|Subdominant|vierde trap IV|De vierde trap van een toonsoort.|In C-majeur is F de subdominant.
harmony|Dominant|vijfde trap V|De vijfde trap van een toonsoort die vaak naar de tonika leidt.|G heeft in C-majeur vaak een dominantfunctie.
harmony|Cadens|cadence slotwending|Een harmonische of melodische wending die een frase afsluit of onderbreekt.|Een V–I-cadens geeft vaak een duidelijke afsluiting.
harmony|Consonantie|consonant|Een samenklank die in een context als stabiel of rustgevend wordt ervaren.|Een reine kwint klinkt vaak stabiel.
harmony|Dissonantie|dissonant spanning|Een samenklank die in een context spanning oproept.|Los niet elke dissonant op eigen initiatief op; hij kan bewust geschreven zijn.
scales|Toonladder|scale|Een geordende reeks tonen binnen een toonstelsel.|Oefen langzaam en luister naar gelijke klank.
scales|Majeur|grote terts dur major|Diatonische toonladder met afstanden heel-heel-half-heel-heel-heel-half.|C-majeur: c d e f g a b c.
scales|Natuurlijk mineur|kleine terts moll minor aeolisch|Toonladder met afstanden heel-half-heel-heel-half-heel-heel.|A-mineur: a b c d e f g a.
scales|Harmonisch mineur|harmonic minor|Natuurlijk mineur met verhoogde zevende trap.|In a-mineur wordt g gis.
scales|Melodisch mineur|melodic minor|Klassiek stijgend mineur met verhoogde zesde en zevende trap; dalend vaak natuurlijk mineur.|A stijgend: a b c d e fis gis a.
scales|Chromatisch|chromatische toonladder|Een reeks van alle twaalf halve toonstappen binnen een octaaf.|Oefen langzaam met gelijkmatige vingerbeweging.
scales|Pentatonisch|pentatoniek vijftonig|Een toonstelsel met vijf verschillende toonklassen per octaaf.|C d e g a vormt een majeurpentatonische reeks.
scales|Heletoonladder|whole tone|Zes toonstappen per octaaf, uitsluitend hele tonen.|C d e fis gis ais c.
scales|Diatonisch|diatoniek|Een zeventonig toonstelsel met vijf hele en twee halve stappen per octaaf.|Majeur en natuurlijk mineur zijn diatonisch.
scales|Toonsoort|key tonaliteit|Het tonale centrum met bijbehorende toonladder en akkoordfuncties.|Lees de voortekening én luister naar de harmonische rustpunten.
scales|Kwintencirkel|circle of fifths|Ordening van toonsoorten in opeenvolgende kwinten.|Vanaf C heeft G één kruis en F één mol.
scales|Parallelle toonsoorten|relative major minor|Majeur en mineur met dezelfde voortekening.|C-majeur en a-mineur zijn parallelle toonsoorten.
scales|Gelijknamige toonsoorten|parallel major minor|Majeur en mineur met dezelfde grondtoon maar verschillende voortekening.|C-majeur en c-mineur.
scales|Enharmonisch|enharmonie|Verschillende spelling voor dezelfde gelijkzwevende toonhoogte.|Fis en ges klinken op een gelijkzwevend instrument gelijk.
scales|Leidtoon|leading tone|Een toon een halve stap onder de tonika die vaak naar de tonika leidt.|B leidt in C-majeur vaak naar c.
scales|Modulatie|toonsoortwisseling|Overgang naar een ander tonaal centrum.|Zoek nieuwe voortekens en herbereken je akkoordfunctie.
scales|Dorisch|dorian|Kerktoonladder als natuurlijk mineur met verhoogde zesde trap.|D–e–f–g–a–b–c–d.
scales|Mixolydisch|mixolydian|Kerktoonladder als majeur met verlaagde zevende trap.|G–a–b–c–d–e–f–g.
intonation|Intonatie|zuiverheid pitch|De nauwkeurigheid en onderlinge afstemming van toonhoogten.|Stem niet alleen op de meter; luister ook naar het akkoord.
intonation|Frequentie|Hz hertz|Aantal trillingen per seconde, uitgedrukt in hertz.|A4 = 440 Hz betekent 440 trillingen per seconde.
intonation|Cent|cents toonhoogteafwijking|Een honderdste van een gelijkzwevende halve toon; 1200 cent is een octaaf.|10 cent verschil is een kleine fractie van een halve toon.
intonation|Referentiestemming|A440 A442 stemtoon|De afgesproken frequentie van de referentie-a.|Gebruik de stemming van de band; 440 of 442 Hz is een afspraak.
intonation|Gelijkzwevende stemming|equal temperament getemperd|Verdeelt het octaaf in twaalf gelijke logaritmische stappen.|Een stemapparaat vergelijkt meestal met deze stemming.
intonation|Reine stemming|just intonation zuiver|Stemt intervallen af op eenvoudige frequentieverhoudingen.|Een reine grote terts is ongeveer 13,7 cent lager dan gelijkzwevend bij dezelfde grondtoon.
intonation|Reine grote terts|5:4|Frequentieverhouding 5:4; circa 13,7 cent lager dan de gelijkzwevende grote terts.|Pas dit alleen toe als de harmonische functie erom vraagt.
intonation|Reine kleine terts|6:5|Frequentieverhouding 6:5; circa 15,6 cent hoger dan de gelijkzwevende kleine terts.|Luister naar de grondtoon van het akkoord.
intonation|Reine kwint afstemmen|3:2|Frequentieverhouding 3:2; circa 2 cent hoger dan de gelijkzwevende kwint.|Speel de kwint tegen een stabiele grondtoon.
intonation|Zweving|beats kloppen|Een periodieke luidheidsverandering als nabije frequenties tegelijk klinken.|Stem langzaam tot de zweving minder wordt.
intonation|Grondfrequentie|fundamental|De laagste frequentie van een periodieke toon, vaak bepalend voor de waargenomen toonhoogte.|De boventonen dragen bij aan de klankkleur.
intonation|Harmonischen|harmonic boventonen|Frequenties die gehele veelvouden van een grondfrequentie zijn.|De tweede harmonische ligt een octaaf hoger.
intonation|Natuurtonenreeks|partiaal natuurtoonreeks|Toonhoogten die een koperblazer bij dezelfde buislengte kan aanspreken.|Oefen rustige lipslurs zonder de ventielen te veranderen.
intonation|Resonantie|resonance|De versterkte reactie van een systeem rond bepaalde frequenties.|Zoek het centrum van een toon in plaats van hem met kracht te duwen.
intonation|Stemschuif|tuning slide|Verandert de effectieve buislengte en daarmee de algemene stemming.|Warme lucht beïnvloedt toonhoogte; speel eerst rustig warm.
intonation|Trigger|ventieltrigger stempomp|Een mechanisme waarmee een stembuis tijdens het spelen wordt verschoven.|Gebruik de trigger op tonen die correctie nodig hebben; controleer op gehoor.
brass|Transpositie|transponeren klingend concert pitch|Verschil tussen geschreven en klinkende toonhoogte.|Een geschreven c op Bes-cornet klinkt als bes; op althoorn in Es als es.
brass|Klinkende toonhoogte|concert pitch in C|De werkelijke toon die klinkt, los van de geschreven partij.|Vergelijk klinkende tonen wanneer verschillende instrumenten stemmen.
brass|Bes-instrument|B-flat Bb|Instrument waarbij geschreven c in de gebruikelijke getransponeerde g-sleutel als bes klinkt (met instrumentafhankelijk octaaf).|Cornet, bugel, bariton en euphonium zijn voorbeelden.
brass|Es-instrument|E-flat Eb|Instrument waarbij geschreven c in getransponeerde g-sleutel als es klinkt (met instrumentafhankelijk octaaf).|Sopraancornet, althoorn en Es-bas zijn voorbeelden.
brass|Ventielen|pistons valves|Verlengen de effectieve luchtkolom om de toonhoogte te verlagen.|Eerste ventiel ongeveer een hele toon, tweede halve, derde anderhalve.
brass|Compenserend systeem|compensating euphonium tuba|Extra buislengte corrigeert bepaalde gecombineerde ventielgrepen, vooral bij het vierde ventiel.|Intonatie blijft afhankelijk van instrument en speler.
brass|Vierde ventiel|4e ventiel fourth valve|Verlengt de luchtkolom doorgaans met een reine kwart.|Kan de combinatie 1–3 vervangen en het lage register uitbreiden.
brass|Trekstanden|trombone posities slide|De zeven gebruikelijke schuifposities van de tenortrombone.|De exacte plaats varieert per natuurtoon en gewenste intonatie.
brass|Embouchure|lipzetting|De samenwerking van lippen, mondhoeken en omliggende spieren bij het spelen.|Zoek een ontspannen, stabiele instelling; vermijd onnodige druk.
brass|Ademsteun|luchtsteun ademtechniek|Gecoördineerde uitademing die de luchtstroom tijdens het spelen ondersteunt.|Adem soepel in en houd de uitgaande lucht gecontroleerd.
brass|Lipslur|lipbinding|Een gebonden overgang tussen natuurtonen bij dezelfde buislengte.|Oefen langzaam met gelijkmatige lucht, zonder nieuwe tongaanzet.
brass|Pedaaltoon|pedal note|De laagste grondtoon van een koperinstrument bij de betreffende buislengte.|Speel ontspannen en forceer het lage register niet.
brass|Mondstuk|mouthpiece|Het onderdeel waarmee de liptrilling aan het instrument wordt gekoppeld.|Een ander mondstuk verandert niet vanzelf je techniek.
brass|Dempers|mute sordino|Hulpmiddelen die klankkleur en soms sterkte of stemming veranderen.|Straight, cup en harmon zijn verschillende typen; let op de aanwijzing.
brass|Con sordino|met demper|Speel met demper.|Zet de gevraagde demper op tijd klaar.
brass|Senza sordino|zonder demper open|Speel zonder demper.|Verwijder de demper vóór de volgende inzet.
brass|Balans|balance|De verhouding van klanksterkte en aanwezigheid tussen partijen.|Begeleidende stemmen geven ruimte aan de melodie.
brass|Blend|menging klankmenging|Hoe klanken van verschillende spelers samensmelten.|Luister naar aanzet, toonlengte, kleur en vibrato van je sectie.
brass|Frasering|phrase muzikale zin|Muziek in betekenisvolle zinnen en spanningsbogen vormgeven.|Plan ademhalingen op muzikale rustpunten.
brass|Vibrato|trilling|Een regelmatige kleine variatie rond de toonhoogte en/of klank.|Pas snelheid en breedte aan de stijl en sectie aan.
brass|Ademteken|breath mark|Een aanwijzing om te ademen, vaak weergegeven als komma.|Adem kort en verstoor indien mogelijk de puls niet.|’
brass|Tutti|allemaal geheel orkest|Alle aangewezen spelers spelen samen.|Luister naar de totale bandklank, niet uitsluitend naar jezelf.
brass|Solo|soli|Eén speler (solo) of meerdere uitgelichte spelers (soli) komen naar voren.|Draag de muzikale lijn; begeleiders geven ruimte.
brass|Divisi|div verdeeld|Een groep verdeelt de genoteerde stemmen onder de spelers.|Spreek af wie welke noot speelt.
brass|Unisono|unis unison|Spelers spelen dezelfde melodie op dezelfde toonhoogte, of volgens afspraak in octaven.|Stem de gezamenlijke aanzet en toonhoogte.
terms|Largo|zeer breed langzaam|Een brede, langzame tempoaanduiding.|Voel de grote muzikale boog; exacte BPM hangt van het stuk af.
terms|Adagio|langzaam rustig|Een langzaam, rustig tempo.|Laat de melodie ademen.
terms|Andante|gaand wandelend|Een gematigd, voortgaand tempo.|Behoud een natuurlijke bewegingspuls.
terms|Moderato|gematigd|Een gematigd tempo.|Volg de metronoomaanduiding als die is gegeven.
terms|Allegretto|enigszins levendig|Een tamelijk vlot, licht tempo.|Houd articulatie soepel.
terms|Allegro|vrolijk snel|Een levendig, vlot tempo.|Sneller betekent niet gehaast.
terms|Vivace|levendig|Een levendig, energiek tempo.|Behoud heldere articulatie.
terms|Presto|zeer snel|Een zeer snel tempo.|Oefen passages eerst langzamer.
terms|Grave|ernstig zwaar|Een ernstige, vaak zeer langzame of gewichtige uitvoering.|Geef de toon gewicht zonder te forceren.
terms|Maestoso|majestueus|Waardig en groots spelen.|Denk aan brede frasering, niet enkel extra volume.
terms|Cantabile|zangerig|Zingend en melodisch uitvoeren.|Hoor de frase als een gezongen lijn.
terms|Dolce|zacht liefelijk|Met een zachte, milde expressie.|Richt je op ronde toon en een lichte aanzet.
terms|Espressivo|expressief espress|Uitdrukkingsvol spelen.|Maak richting en spanning in de muzikale zin hoorbaar.
terms|Con brio|met vuur|Met geestdrift en energie.|Maak het ritme levendig zonder te versnellen.
terms|Con moto|met beweging|Met beweging en voortgang.|Laat langere noten niet stilvallen in de frase.
terms|Agitato|onrustig opgewonden|Met een geagiteerde, onrustige expressie.|Behoud ritmische controle ondanks de spanning.
terms|Tranquillo|rustig|Kalm en rustig spelen.|Laat ruimte in de klank zonder de puls los te laten.
terms|Sostenuto|gedragen|Gedragen en aangehouden uitvoeren.|Ondersteun de volledige toonlengte.
terms|Poco|een beetje|Geeft een beperkte mate van een aanwijzing aan.|Poco ritardando: een beetje vertragen.
terms|Molto|veel zeer|Versterkt een aanwijzing.|Molto crescendo: duidelijk meer sterkte opbouwen.
terms|Poco a poco|beetje bij beetje|Geleidelijk, in kleine stappen.|Verdeel de verandering over de aangegeven passage.
terms|Sempre|steeds altijd|De aanwijzing blijft gelden tot een verandering.|Sempre piano: blijf zacht spelen.
terms|Simile|op dezelfde wijze|Ga verder op dezelfde manier als eerder aangegeven.|Herhaal bijvoorbeeld dezelfde articulatie.
terms|Meno mosso|minder beweging|Minder bewogen, vaak relatief rustiger in tempo.|De verandering is relatief ten opzichte van het voorgaande.
terms|Più mosso|meer beweging piu|Meer bewogen, vaak een relatief sneller tempo.|Luister naar de nieuwe puls.
terms|Non troppo|niet te veel|Beperkt een aanwijzing.|Allegro non troppo: levendig, maar niet te snel.
terms|Attacca|direct verder|Ga zonder onderbreking naar het volgende gedeelte.|Blijf gereed na de laatste maat.
terms|Loco|normale ligging|Herstel de normale genoteerde ligging na bijvoorbeeld een octaafaanwijzing.|Lees vanaf hier weer op de normale toonhoogte.
terms|A piacere|naar believen vrij|Met enige vrijheid in tempo en uitvoering.|Stem de vrijheid af als anderen meespelen.
terms|Ad libitum|ad lib vrij|Naar believen; uitvoering of passage kan naar context vrij of facultatief zijn.|Controleer of de aanwijzing over timing of deelname gaat.
`;
const entries=raw.trim().split('\n').map((line,i)=>{const [cat,term,aliases,definition,tip,sign='',example='']=line.split('|');return {id:i,cat,term,aliases,definition,tip,sign,example};});
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/♯/g,'is').replace(/♭/g,'es').replace(/[^a-z0-9+/# ]/g,' ').replace(/\s+/g,' ').trim();
const index=entries.map(e=>({...e,search:norm([e.term,e.aliases,e.definition,e.tip,e.sign].join(' ')),name:norm(e.term+' '+e.aliases)}));
const symbols={'♯':['Kruis'],'♭':['Mol'],'♮':['Herstellingsteken'],'•':['Staccato'],'♩.':['Punt achter een noot'],'—':['Tenuto'],'^':['Marcato'],'>':['Accent','Decrescendo'],'<':['Crescendo'],'pp':['Pianissimo'],'p':['Piano'],'mp':['Mezzo piano'],'mf':['Mezzo forte'],'f':['Forte'],'ff':['Fortissimo'],'sfz':['Sforzando'],'fp':['Forte piano'],'tr':['Triller']};
function search(query,category='all'){
 const rawQuery=String(query??'').trim().toLowerCase();
 const symbol=rawQuery==='.'?'•':rawQuery==='#'?'♯':rawQuery;
 if(Object.prototype.hasOwnProperty.call(symbols,symbol))return index.filter(e=>(category==='all'||e.cat===category)&&symbols[symbol].includes(e.term));
 if(rawQuery&&!norm(rawQuery))return [];

 const words=norm(query).split(' ').filter(Boolean);
 return index.filter(e=>(category==='all'||e.cat===category)&&words.every(w=>e.search.includes(w))).sort((a,b)=>{
 const q=norm(query);function rank(e){return !q?0:norm(e.term)===q?3:norm(e.term).startsWith(q)?2:e.name.includes(q)?1:0;}return rank(b)-rank(a)||a.term.localeCompare(b.term,'nl');
 });
}
const api={categories,entries,search,symbols};
if(typeof module!=='undefined'&&module.exports){module.exports=api;return;}
window.OefenTheorie=api;
})();
