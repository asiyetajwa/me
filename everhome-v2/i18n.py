# Everhome landing mockup: English, Spanish and Somali strings. Spanish uses "usted".
# Somali is a careful first draft and needs a native speaker's review before launch.
# build: python3 i18n.py  (tags each English string in index.html and writes i18n.js)
import json, re

T = [
 # nav and shared
 ("How It Works", "Cómo Funciona", "Sida Ay U Shaqeyso"),
 ("A Real Example", "Un Ejemplo Real", "Tusaale Dhab Ah"),
 ("Pricing", "Precios", "Qiimaha"),
 ("For Contractors", "Para Contratistas", "Qandaraaslayaasha"),
 ("Book a Visit", "Reservar una Visita", "Ballan Qabso"),
 # hero
 ("Home safety for Minnesota families", "Seguridad en el hogar para familias de Minnesota", "Badbaadada guriga ee qoysaska Minnesota"),
 ("Find the fall risks before they find ", "Encuentre los riesgos de caída antes de que alcancen a ", "Hel khatarta dhicitaanka ka hor intaanay gaarin "),
 ("Everhome looks at a home the way the person living there uses it, plans the fixes, and has our own vetted contractors do the work. One coordinator manages it until it is done.",
  "Everhome mira la casa como la usa quien vive en ella, planea los arreglos, y nuestros propios contratistas verificados hacen el trabajo. Un coordinador lo maneja hasta que esté terminado.",
  "Everhome waxay guriga u eegtaa sida qofka ku nool u isticmaalo, waxay qorsheysaa hagaajinta, qandaraaslayaal aan hubinnay ayaana shaqada qabta. Hal isku-duwe ayaa maamula ilaa ay dhammaato."),
 ("See How It Works", "Vea Cómo Funciona", "Arag Sida Ay U Shaqeyso"),
 ("Khadra's home after a one-hour visit: five places where a fall is likely, each with a fix and a price.",
  "La casa de Khadra después de una visita de una hora: cinco lugares donde es probable una caída, cada uno con su arreglo y su precio.",
  "Guriga Khadra kadib booqasho hal saac ah: shan meelood oo dhicitaan ka dhici karo, mid walba hagaajin iyo qiime leh."),
 ("to fix", "por arreglar", "la hagaajinayo"),
 ("Call or text us in your language: ", "Llámenos o escríbanos en su idioma: ", "Nagala soo xiriir afkaaga: "),
 # statement
 ("Where every visit starts", "Así empieza cada visita", "Halka booqasho walba ka bilaabato"),
 ("\"What have you stopped doing at home that you'd like to do again?\"", "\"¿Qué ha dejado de hacer en casa que le gustaría volver a hacer?\"", "\"Maxaad joojisay inaad guriga ku sameyso, oo aad jeclaan lahayd inaad mar kale sameyso?\""),
 ("We ask the person who lives there first. The answer decides the job, so the money goes to the fix that matters, not the one that looked obvious from three states away.",
  "Primero le preguntamos a la persona que vive allí. Su respuesta decide el trabajo, para que el dinero vaya al arreglo que importa, no al que parecía obvio desde tres estados de distancia.",
  "Marka hore waxaan weydiinnaa qofka halkaas ku nool. Jawaabtiisa ayaa go'aamisa shaqada, si lacagtu ugu baxdo hagaajinta muhiimka ah, ee aysan ugu bixin tii u muuqatay mid cad meel fog."),
 # story
 ("A real example, with fictional names", "Un ejemplo real, con nombres ficticios", "Tusaale dhab ah, magacyo male ah"),
 ("The wrong door.", "La puerta equivocada.", "Albaabka khaldan."),
 ("01 The request", "01 La solicitud", "01 Codsiga"),
 ("Daughter, in Seattle", "Hija, en Seattle", "Gabadheeda, Seattle"),
 ("Mom needs a rail at the front door. Can someone come and look?", "Mamá necesita un pasamanos en la puerta principal. ¿Puede venir alguien a ver?", "Hooyo waxay u baahan tahay gacan-qabsi albaabka hore. Qof ma iman karaa inuu eego?"),
 ("Of course. Before I book anything, may I call your mother and ask what is hardest for her?", "Claro. Antes de reservar nada, ¿puedo llamar a su mamá y preguntarle qué es lo más difícil para ella?", "Haa. Intaanan wax ballamin, ma wici karaa hooyadaa oo weydiin karaa waxa ugu adag iyada?"),
 ("02 Asking Khadra", "02 Preguntarle a Khadra", "02 Weydiinta Khadra"),
 ("Apple Valley · speaks Somali", "Apple Valley · habla somalí", "Apple Valley · ku hadasha Soomaali"),
 ("\"I don't use the front door. I come in through the garage with my groceries.\"", "\"No uso la puerta principal. Entro por el garaje con mis compras.\"", "\"Albaabka hore ma isticmaalo. Garaashka ayaan ka soo galaa anigoo wata raashinka.\""),
 ("Asked in Somali, by phone. She agreed to share only the appointment time with Amina.", "Se le preguntó en somalí, por teléfono. Aceptó compartir con Amina solo la hora de la cita.", "Waxaa lagu weydiiyay Soomaali, taleefan. Waxay ogolaatay in Amina loo sheego waqtiga ballanta oo keliya."),
 ("03 The right job", "03 El trabajo correcto", "03 Shaqada saxda ah"),
 ("Garage", "Garaje", "Garaash"),
 ("Kitchen", "Cocina", "Jikada"),
 ("Living room", "Sala", "Qolka fadhiga"),
 ("Rail at the front door", "Pasamanos en la puerta principal", "Gacan-qabsi albaabka hore"),
 ("Garage entry: a rail, a safe step, and a shelf to set the groceries down.", "Entrada del garaje: un pasamanos, un escalón seguro y una repisa para dejar las compras.", "Albaabka garaashka: gacan-qabsi, jaranjaro badbaado leh, iyo shelf lagu dhigo raashinka."),
 # how it works
 ("How it works", "Cómo funciona", "Sida ay u shaqeyso"),
 ("Four steps, one person in charge.", "Cuatro pasos, una persona a cargo.", "Afar tallaabo, hal qof oo masuul ah."),
 ("Listen", "Escuchar", "Dhageysi"),
 ("Call, text or use the app, in English, Somali or Spanish. We ask the person who lives there what is hard, and what they want to share with family.",
  "Llame, escriba o use la app, en inglés, somalí o español. Le preguntamos a quien vive allí qué le cuesta y qué quiere compartir con su familia.",
  "Wac, qoraal soo dir ama isticmaal app-ka, Ingiriis, Soomaali ama Isbaanish. Waxaan weydiinnaa qofka ku nool waxa ku adag iyo waxa uu doonayo inuu la wadaago qoyska."),
 ("I'll let Amina know the appointment time, and nothing else.", "Le avisaré a Amina la hora de la cita, y nada más.", "Amina waxaan u sheegi doonaa waqtiga ballanta oo keliya."),
 ("Measure", "Medir", "Cabbir"),
 ("An assessor scans each room in about a minute, then checks every measurement a fix depends on with a tape. Nothing is quoted on a guess.",
  "Un evaluador escanea cada cuarto en un minuto, más o menos, y luego revisa con cinta métrica cada medida de la que depende un arreglo. Nada se cotiza adivinando.",
  "Qiimeeye ayaa qol walba ku sawira qiyaastii hal daqiiqo, kadibna cabbir walba oo hagaajin ku xiran ku hubiya cabbirka. Waxba qiyaas laguma qiimeeyo."),
 ("Door 29.5 in", "Puerta 29.5 in", "Albaab 29.5 in"),
 ("Tub rim 17 in", "Borde de tina 17 in", "Qubeyska 17 in"),
 ("Plan", "Planear", "Qorshe"),
 ("You see the home today and after the fixes, with a price for each one. The plan stays a draft until the assessor signs off.",
  "Usted ve la casa hoy y después de los arreglos, con un precio para cada uno. El plan sigue como borrador hasta que el evaluador lo aprueba.",
  "Waxaad aragtaa guriga maanta iyo kadib hagaajinta, mid walba qiimihiisa. Qorshuhu waa qabyo ilaa qiimeeyuhu ansixiyo."),
 ("5 to fix", "5 por arreglar", "5 la hagaajinayo"),
 ("Draft until checked", "Borrador hasta revisarlo", "Qabyo ilaa la hubiyo"),
 ("Checked", "Revisado", "La hubiyay"),
 ("Fix and follow up", "Arreglar y dar seguimiento", "Hagaaji oo la soco"),
 ("Contractors from our network quote the same job, line by line. Your coordinator manages the work and calls back until the person living there says it is better.",
  "Contratistas de nuestra red cotizan el mismo trabajo, línea por línea. Su coordinador maneja la obra y vuelve a llamar hasta que quien vive allí diga que está mejor.",
  "Qandaraaslayaasha shabakadeenna waxay qiimeeyaan isla shaqada, sadar sadar. Isku-duwahaagu wuu maamulaa shaqada oo dib u wacaa ilaa qofka ku nool uu yiraahdo way fiicnaatay."),
 ("Open item", "Pendiente", "Hawl furan"),
 ("Who", "Quién", "Yaa"),
 ("Next", "Siguiente", "Xiga"),
 ("Garage rail and step", "Pasamanos y escalón del garaje", "Gacan-qabsiga iyo jaranjarada garaashka"),
 ("Grab bars", "Barras de apoyo", "Birta qabsiga"),
 ("Call Khadra", "Llamar a Khadra", "Wac Khadra"),
 ("Tue 2 Dec", "mar 2 dic", "Tal 2 Dis"),
 ("Wed 3 Dec", "mié 3 dic", "Arb 3 Dis"),
 ("Fri 5 Dec", "vie 5 dic", "Jim 5 Dis"),
 ("Tue 25 Nov", "mar 25 nov", "Tal 25 Nof"),
 ("Fri 12 Dec", "vie 12 dic", "Jim 12 Dis"),
 ("Thu 4 Dec", "jue 4 dic", "Kha 4 Dis"),
 # before and after
 ("See it before it's built", "Véalo antes de construirlo", "Arag ka hor intaan la dhisin"),
 ("The same home, after the work.", "La misma casa, después del trabajo.", "Isla guriga, kadib shaqada."),
 ("Today", "Hoy", "Maanta"),
 ("After the Fixes", "Después de los Arreglos", "Kadib Hagaajinta"),
 ("Khadra's plan", "El plan de Khadra", "Qorshaha Khadra"),
 ("Garage rail, step and shelf", "Pasamanos, escalón y repisa del garaje", "Gacan-qabsi, jaranjaro iyo shelf garaashka"),
 ("Walk-in shower and grab bars", "Ducha sin borde y barras de apoyo", "Qubeys la galo iyo birta qabsiga"),
 ("Second rail on the stairs", "Segundo pasamanos en la escalera", "Gacan-qabsi labaad jaranjarada"),
 ("Path lights to the bathroom", "Luces en el camino al baño", "Nalal jidka musqusha"),
 ("A flat, low-pile rug", "Una alfombra plana y baja", "Roog siman oo hoose"),
 ("Example prices. Every quote comes from our network, line by line.", "Precios de ejemplo. Cada cotización viene de nuestra red, línea por línea.", "Qiimayaal tusaale ah. Qiimeyn walba waxay ka timaaddaa shabakadeenna, sadar sadar."),
 ("Tested before anyone buys", "Probado antes de comprar", "La tijaabiyay ka hor iibsashada"),
 ("The door hits the shelf", "La puerta choca con la repisa", "Albaabku wuxuu ku dhacayaa shelf-ka"),
 ("Other side: clears by 4 in", "Del otro lado: libra 4 in", "Dhinaca kale: 4 in ayuu ka fog yahay"),
 ("Room checked for her cane", "Espacio revisado para su bastón", "Meel ul-tiirsiga loo hubiyay"),
 ("Every plan is drawn for the person, not for an average. The path from bed to bathroom is measured and lit for how Khadra walks at night.",
  "Cada plan se dibuja para la persona, no para un promedio. El camino de la cama al baño se mide e ilumina según cómo camina Khadra de noche.",
  "Qorshe walba waxaa loo sameeyaa qofka, ma aha celcelis. Jidka sariirta ilaa musqusha waa la cabbiray oo loo iftiimiyay sida Khadra habeenkii u socoto."),
 # follow-through
 ("After the work", "Después del trabajo", "Kadib shaqada"),
 ("Done has two answers.", "Terminado tiene dos respuestas.", "Dhammaad wuxuu leeyahay laba jawaabood."),
 ("Your Everhome coordinator", "Su contacto en Everhome", "Isku-duwahaaga Everhome"),
 ("One person owns the job from the first call to the last check. Every open item has a name, a next step and a date.",
  "Una persona se hace cargo del trabajo desde la primera llamada hasta la última revisión. Cada pendiente tiene un nombre, un siguiente paso y una fecha.",
  "Hal qof ayaa masuul ka ah shaqada laga bilaabo wicitaanka koowaad ilaa hubinta ugu dambeysa. Hawl furan walba waxay leedahay magac, tallaabo xigta iyo taariikh."),
 ("Assessor visit", "Visita del evaluador", "Booqashada qiimeeyaha"),
 ("Work starts", "Empieza la obra", "Shaqadu way bilaabanaysaa"),
 ("Re-check visit", "Visita de revisión", "Booqasho dib-u-hubin"),
 ("The job is closed only when both say yes", "El trabajo se cierra solo cuando los dos dicen que sí", "Shaqada waxaa la xiraa marka labaduba yiraahdaan haa"),
 ("\"Rail, step and shelf installed.\"", "\"Pasamanos, escalón y repisa instalados.\"", "\"Gacan-qabsiga, jaranjarada iyo shelf-ka waa la rakibay.\""),
 ("Installed", "Instalado", "La rakibay"),
 ("\"The shelf is on the wrong side of the door.\"", "\"La repisa quedó del lado equivocado de la puerta.\"", "\"Shelf-ku wuxuu ku yaal dhinaca khaldan ee albaabka.\""),
 ("Not yet", "Todavía no", "Weli maya"),
 ("Calls back the same day. Riverbend moves the shelf on Thursday.", "Devuelve la llamada el mismo día. Riverbend mueve la repisa el jueves.", "Isla maalintaas ayay dib u wacdaa. Riverbend waxay shelf-ka wareejinaysaa Khamiista."),
 ("\"I carry my groceries in by myself again.\"", "\"Otra vez entro mis compras yo sola.\"", "\"Mar kale ayaan keligay raashinka gudaha u keenaa.\""),
 ("Closed", "Cerrado", "La xiray"),
 # pricing
 ("One-time prices. No subscriptions.", "Precios de un solo pago. Sin suscripciones.", "Qiimo hal mar ah. Is-diiwaangelin la'aan."),
 ("Virtual 3D", "3D Virtual", "3D Fog"),
 ("one-time", "pago único", "hal mar"),
 ("You scan with your phone, guided step by step. Switch to an assessor visit any time and pay the difference.", "Usted escanea con su teléfono, paso a paso. Cambie a una visita del evaluador cuando quiera y pague la diferencia.", "Adiga ayaa taleefankaaga ku sawira, tallaabo tallaabo. Waqti kasta u beddel booqasho qiimeeye oo bixi farqiga."),
 ("In-Person Visit", "Visita en Persona", "Booqasho Joogto ah"),
 ("An assessor walks the home room by room and leaves a written plan.", "Un evaluador recorre la casa cuarto por cuarto y deja un plan por escrito.", "Qiimeeye ayaa guriga qol qol u maraya oo kaa tagaya qorshe qoran."),
 ("$250 for our first 5 families", "$250 para nuestras primeras 5 familias", "$250 shanta qoys ee ugu horreeya"),
 ("Standard 3D", "3D Estándar", "3D Caadi"),
 ("Visit and scan, the home today and after, measurements checked by your assessor, and quotes from our network.", "Visita y escaneo, la casa hoy y después, medidas revisadas por su evaluador y cotizaciones de nuestra red.", "Booqasho iyo sawir, guriga maanta iyo kadib, cabbiro uu hubiyay qiimeeyuhu, iyo qiimeyn shabakadeenna."),
 ("Most families choose this", "La que más eligen", "Qoysaska badankood tan ayay doortaan"),
 ("Home Plan", "Plan del Hogar", "Qorshaha Guriga"),
 ("A 90-minute visit covering every room, and a plan for the next five years as needs change.", "Una visita de 90 minutos por todos los cuartos, y un plan para los próximos cinco años según cambien las necesidades.", "Booqasho 90 daqiiqo ah oo qol walba gaarta, iyo qorshe shanta sano ee soo socota marka baahiyuhu isbeddelaan."),
 (" one-time for a second person in the same home", " pago único por una segunda persona en la misma casa", " hal mar qof labaad oo isla guriga jooga"),
 (" one-time re-check after the work", " pago único por la revisión después del trabajo", " hal mar dib-u-hubin kadib shaqada"),
 ("Contractors in our network never add a fee to your quote", "Los contratistas de nuestra red nunca agregan una comisión a su cotización", "Qandaraaslayaasha shabakadeennu weligood khidmad kuma daraan qiimeyntaada"),
 ("Full refund until 48 hours before the visit.", "Reembolso completo hasta 48 horas antes de la visita.", "Lacag celin buuxda ilaa 48 saac ka hor booqashada."),
 # promises
 ("What we promise", "Lo que prometemos", "Waxa aan ballanqaadno"),
 ("Plain rules, kept.", "Reglas claras, cumplidas.", "Xeerar cad, la ilaaliyo."),
 ("Every contractor is checked", "Cada contratista es revisado", "Qandaraasle walba waa la hubiyay"),
 ("License, liability insurance, workers' comp and lead-safe work for older homes. A lapsed document blocks them automatically.", "Licencia, seguro de responsabilidad, seguro de trabajadores y trabajo seguro con plomo en casas antiguas. Un documento vencido los bloquea automáticamente.", "Shati, caymis mas'uuliyadeed, caymiska shaqaalaha iyo shaqo ka badbaado leh rasaasta guryaha duugga ah. Dukumenti dhacay si toos ah ayuu u joojiyaa."),
 ("The person living there decides", "Decide quien vive allí", "Qofka ku nool ayaa go'aamiya"),
 ("Photos and health details are separate choices, shared only with who they choose, and deleted when they ask.", "Las fotos y los datos de salud son decisiones separadas, se comparten solo con quien elijan y se borran cuando lo pidan.", "Sawirrada iyo xogta caafimaadku waa doorashooyin gooni ah, waxaa la wadaagaa cidda ay doortaan oo keliya, waana la tirtiraa markay codsadaan."),
 ("No surprise fees", "Sin cargos sorpresa", "Khidmad lama filaan ah ma jirto"),
 ("The price you approve is the price you pay. Contractors pay our network fee, never you.", "El precio que usted aprueba es el que paga. Los contratistas pagan nuestra comisión de red, nunca usted.", "Qiimaha aad ansixiso ayaad bixisaa. Qandaraaslayaasha ayaa bixiya khidmadda shabakadda, adiga marnaba."),
 ("Safety, not medicine", "Seguridad, no medicina", "Badbaado, ma aha daawo"),
 ("We find hazards and plan fixes. We don't diagnose or give medical advice.", "Encontramos peligros y planeamos arreglos. No diagnosticamos ni damos consejos médicos.", "Waxaan helnaa khataraha oo qorsheynaa hagaajinta. Ma baarno cudur mana bixinno talo caafimaad."),
 # contractors and partners
 ("For contractors", "Para contratistas", "Qandaraaslayaasha"),
 ("Join the Everhome network.", "Únase a la red de Everhome.", "Ku biir shabakadda Everhome."),
 ("We work directly with a small network of licensed, insured contractors. Every job arrives measured and checked, with a plan and a cut list. You pay 10 to 12% only on work you win.",
  "Trabajamos directamente con una red pequeña de contratistas con licencia y seguro. Cada trabajo llega medido y revisado, con un plan y una lista de cortes. Usted paga del 10 al 12% solo por el trabajo que gana.",
  "Waxaan si toos ah ula shaqeynaa shabakad yar oo qandaraaslayaal shati iyo caymis leh. Shaqo walba waxay timaaddaa iyadoo la cabbiray oo la hubiyay, qorshe iyo liis jar leh. Waxaad bixisaa 10 ilaa 12% shaqada aad hesho oo keliya."),
 ("Apply to Join", "Solicitar Unirse", "Codso Inaad Ku Biirto"),
 ("Read the Standards", "Lea los Estándares", "Akhri Heerarka"),
 ("For partners", "Para socios", "La-hawlgalayaasha"),
 ("Use our network for your clients.", "Use nuestra red para sus clientes.", "U isticmaal shabakadeenna macaamiishaada."),
 ("Home care agencies and senior living teams can list their clients' jobs with us and get the same checked contractors.", "Las agencias de cuidado en casa y los equipos de vivienda para mayores pueden registrar los trabajos de sus clientes con nosotros y tener los mismos contratistas revisados.", "Hay'adaha daryeelka guriga iyo kooxaha guryaha waayeelka waxay nala diiwaangelin karaan shaqooyinka macaamiishooda oo heli karaan isla qandaraaslayaasha la hubiyay."),
 ("One coordinator per home", "Un coordinador por casa", "Hal isku-duwe guri walba"),
 ("Same standards, same follow-up", "Mismos estándares, mismo seguimiento", "Isla heerar, isla la-socod"),
 ("Monthly partner listing", "Registro mensual para socios", "Diiwaangelin bille ah oo la-hawlgalayaal"),
 ("Talk to Us", "Hable con Nosotros", "Nala Hadal"),
 # footer
 ("For families across Minnesota.", "Para familias en todo Minnesota.", "Qoysaska Minnesota oo dhan."),
 ("More years at home.", "Más años en casa.", "Sanado badan oo guriga lagu jiro."),
 ("Everhome is home safety consulting, not medical or therapy services. Work is carried out by independent, licensed contractors in the Everhome network. A mockup: people, homes, prices and contractors shown are examples.",
  "Everhome es asesoría de seguridad en el hogar, no servicios médicos ni de terapia. El trabajo lo hacen contratistas independientes con licencia de la red de Everhome. Una maqueta: las personas, casas, precios y contratistas que se muestran son ejemplos.",
  "Everhome waa la-talin badbaadada guriga, ma aha adeeg caafimaad ama daaweyn. Shaqada waxaa qabta qandaraaslayaal madax-bannaan oo shati leh oo ka tirsan shabakadda Everhome. Tani waa muunad: dadka, guryaha, qiimayaasha iyo qandaraaslayaasha la muujiyay waa tusaalooyin."),
]

ROT = {
 "en": ["Mom.", "Dad.", "Grandma.", "Grandpa.", "Aunt.", "Uncle."],
 "es": ["Mamá.", "Papá.", "la abuela.", "el abuelo.", "la tía.", "el tío."],
 "so": ["Hooyo.", "Aabo.", "Ayeeyo.", "Awoowe.", "Eedo.", "Adeer."],
}
PRICES = ["$1,150 to $1,600", "$5,800 to $7,500", "$350 to $650", "$80 to $200", "$80 to $150"]  # tagged as p0 to p4 in index.html
SVG_TEXT = {"Garage", "Kitchen", "Living room", "The door hits the shelf", "Other side: clears by 4 in"}

if __name__ == "__main__":
    s = open("index.html").read()
    es, so, missing = {}, {}, []
    for i, (en, e, o) in enumerate(T):
        key = f"t{i}"
        tag = "tspan" if en in SVG_TEXT else "span"
        es[key] = e; so[key] = o
        if f'data-t="{key}"' in s: continue  # already tagged: rerunning is safe
        pat = ">" + re.escape(en) + "<"
        new, n = re.subn(pat, f"><{tag} data-t=\"{key}\">{en}</{tag}><", s)
        if n == 0: missing.append(en)
        s = new
    for k, pr in enumerate(PRICES):
        es[f"p{k}"] = pr.replace(" to ", " a "); so[f"p{k}"] = pr.replace(" to ", " ilaa ")
    open("index.html", "w").write(s)
    open("i18n.js", "w").write("window.EH_I18N = " + json.dumps({"es": es, "so": so, "rot": ROT}, ensure_ascii=True) + ";\n")
    print(len(T), "strings,", "missing:", missing)
