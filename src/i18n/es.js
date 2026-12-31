const es = {
	label: "ES",
	name: "Español",
	ui: {
		langLabel: "Idioma",
		menu: "Menú",
		reset: "Reiniciar el mundo",
		worldReset: "Mundo reiniciado",
		dragHint: "Psst… prueba a arrastrar las tarjetas",
		dragHintTouch: "Psst… mantén pulsada una tarjeta para moverla",
		skip: "Saltar al contenido",
		nav: {
			label: "Principal",
			services: "Servicios",
			work: "Trayectoria",
			products: "Productos",
			build: "Crear",
			store: "Tienda",
			games: "Juegos",
			code: "Código",
			about: "Sobre mí",
			contact: "Contacto",
		},
		liveStats: {"live": "En vivo", "online": "en línea", "playing": "jugando", "visits": "visitas hoy", "plays": "partidas hoy", "note": "Anónimo. Sin cookies, no se guarda ninguna IP."},
		footerSub:
			"Ingeniero de software full stack y líder de equipo. Web e infraestructura, con base en África.",
		footerLinks: { github: "GitHub", linkedin: "LinkedIn", email: "Correo" },
		hire: "Contrátame para un proyecto",
		aboutMe: "Sobre mí",
		openToContracts: "Disponible para contratos",
		seeProducts: "Ver mis productos",
		proofLabel: "Dónde he trabajado",
		marquee: "Tecnologías con las que trabajo",
		respLabel: "Resumen del perfil",
		step: "Paso",
		whatIDid: "Qué hice",
		outcome: "Resultado",
		codeSamples: "Hay ejemplos de código en {projects} y en {github}.",
		projectsLink: "la página de proyectos",
		liveTitle: "Productos en línea en los que he contribuido",
		liveLede: "Productos reales con usuarios reales. Abre cualquiera para ver el trabajo en uso.",
		visitSite: "Visitar el sitio",
		liveItems: {"jointearn": "Una plataforma de recompensas donde se gana viendo videos, jugando, leyendo noticias y comprando. Lidero el equipo de producto y soy responsable del frontend React y del backend Node.js.", "eyemark": "La plataforma de Nigeria para seguir proyectos del gobierno y reportar avances. Trabajé en la aplicación web.", closecarbon: "Verificación de emisiones de carbono de Netzence. Construí los smart contracts en Hyperledger y el backend en Python y las APIs que reciben datos del dispositivo de seguimiento.", girllead: "Un acelerador de talento sin ánimo de lucro. Como voluntario, diseñé la arquitectura backend de sus plataformas internas y redacté los requisitos de producto y el plan de migración.", cruva: "Antes UpTk, el marketplace donde construí los flujos de comprador y comerciante. Hoy Cruva es una plataforma de IA para el crecimiento de afiliados de TikTok Shop." },
		storeBanner: { kicker: "Nuevo", title: "La tienda BeezyLabs", text: "Software, integraciones, plantillas y scripts que he construido, en una tienda pequeña. Estamos al principio y añado productos a medida que salen.", cta: "Visitar la tienda", more: "Sobre la tienda" },
		productsTitle: "Productos que construyo",
		allProducts: "Todos los productos",
		viewProduct: "Ver {name}",
		education: "Formación.",
		certifications: "Certificaciones.",
		contactAlt: "¿Prefieres escribir directamente? {email} o {linkedin}.",
		kindWords: "Buenas palabras",
		reactTo: "Reaccionar",
		react: "reaccionar",
		avatarLabel:
			"Retrato de dibujos animados de Edwin. Pulsa para oírle decir algo.",
		avatarTitle:
			"Retrato de dibujos animados de Edwin Anajemba: pelo corto, barba completa, gafas de montura negra y camisa estampada.",
		tiny: {
		 "label": "Gente diminuta",
		 "scoreLabel": "Gente diminuta por bando, y los caídos",
		 "fallen": "Caídos",
		 "hint": "Aquí vive gente diminuta. Toca a alguien para darle un personaje… o acabar con él. Arrastra una tarjeta para cortarles el paso.",
		 "joined": "{name} ({role}) se une a la historia.",
		 "fellNamed": "{name} ({role}) ha caído. 🪦",
		 "fell": "Una personita {side} ha caído. 🪦",
		 "squashed": "Una personita {side} fue aplastada por una tarjeta. 🪦",
		 "war": "¡Guerra! {a} contra {b} ⚔️",
		 "roles": [
		  "Caballero",
		  "Mago",
		  "Panadero",
		  "Constructor",
		  "Granjero",
		  "Bardo",
		  "Mercader",
		  "Arquero"
		 ],
		 "sides": {
		  "red": "rojo",
		  "blue": "azul",
		  "green": "verde"
		 },
		 "lines": [
		  "¡Ahora no, estoy ocupado!",
		  "¡Por el reino!",
		  "¡Cuidado con las tarjetas!",
		  "¿Eso es un despliegue?",
		  "Necesito un café.",
		  "¿Has probado a apagarlo y volverlo a encender?"
		 ]
		},
		term: {
		 "title": "edwin@portfolio: ~",
		 "hint": "Escribe help para ver lo que sé hacer.",
		 "placeholder": "escribe un comando…",
		 "label": "Comando de la terminal",
		 "helpTitle": "Comandos disponibles:",
		 "none": "Aún no hay nada aquí.",
		 "form": "Abrir el formulario de contacto",
		 "projects": "Abrir la página de proyectos",
		 "catUsage": "uso: cat <archivo>  (prueba ls)",
		 "noFile": "cat: {f}: no existe el archivo",
		 "openUsage": "uso: open services | work | about | contact | products | projects | store",
		 "opening": "abriendo {x}…",
		 "langUsage": "uso: lang <{l}>",
		 "langSet": "idioma: {l}",
		 "sudo": "Buen intento. Edwin no está en el archivo sudoers. Se informará de este incidente.",
		 "rm": "Permiso denegado. Quiero a mis archivos.",
		 "exit": "No hay escapatoria, solo /contact.",
		 "notFound": "comando no encontrado: {cmd}. Escribe help.",
		 "matrix": {
		  "wake": "Despierta, Neo...",
		  "follow": "La Matrix te tiene...",
		  "rabbit": "Sigue al conejo blanco.",
		  "inside": "Estás dentro. Prueba: theme red | blue | violet | amber | green. Escribe exit (o pulsa Esc) para tomar la pastilla azul.",
		  "out": "Tomaste la pastilla azul. La historia termina. Despiertas y crees lo que quieras creer.",
		  "already": "Ya estás dentro.",
		  "hint": "Despierta, Neo... La Matrix te tiene. Prueba: red pill",
		  "themeSet": "Lluvia en {c}.",
		  "themeUsage": "uso: theme <{c}>",
		  "exitLabel": "Tomar la pastilla azul (Esc)"
		 },
		 "guideOn": "Pip ha vuelto.",
		 "guideOff": "Pip se fue a descansar. Escribe guide para llamarlo.",
		 "cmds": {
		  "help": "mostrar esta lista",
		  "whoami": "quién soy",
		  "about": "una biografía corta",
		  "skills": "mi stack",
		  "experience": "dónde he trabajado",
		  "products": "lo que estoy construyendo",
		  "projects": "trabajo open source",
		  "contact": "cómo contactarme",
		  "links": "GitHub, LinkedIn, correo",
		  "ls": "listar archivos",
		  "cat": "leer un archivo, ej. cat about.md",
		  "open": "ir a una sección, ej. open work",
		  "lang": "cambiar idioma, ej. lang es",
		  "guide": "llamar o mandar lejos a Pip, el guía: guide on|off",
		  "curl": "mostrar otra vez la respuesta de la API",
		  "clear": "limpiar la pantalla"
		 }
		},
		ask: {
			title: "Pregúntame lo que quieras",
			idle: "Elige una pregunta o escribe la tuya.",
			placeholder: "Escribe una pregunta…",
			send: "Enviar",
			cta: "Contactar",
			fallback: "Buena pregunta, pero no tengo una respuesta preparada. Escríbeme y te respondo como se debe.",
			items: [
			{ q: "¿A qué te dedicas?", a: "Soy Product Team Lead en JointEarn. Dirijo a los desarrolladores, reviso código y soy responsable de la plataforma web y de la infraestructura en la que corre.", emoji: "🚀", keys: ["dedicas", "trabajo", "puesto", "rol", "lider"] },
			{ q: "¿Cuál es tu stack?", a: "TypeScript con NestJS, Python con FastAPI, React y Next.js, PostgreSQL, y AWS con Docker y GitHub Actions. También escribo Solidity en Polygon.", emoji: "🛠️", keys: ["stack", "tecnologia", "habilidad", "lenguaje", "herramienta", "usas"] },
			{ q: "¿Dónde vives?", a: "En África, trabajando con equipos de cualquier lugar.", emoji: "🌍", keys: ["donde", "vives", "basado", "lugar", "pais", "zona"] },
			{ q: "¿Cómo lideras?", a: "Dejo por escrito las decisiones de arquitectura, entrego en pasos pequeños fáciles de revertir y trato el despliegue y la monitorización como parte de la funcionalidad.", emoji: "🧭", keys: ["lider", "gestion", "equipo", "estilo"] },
			{ q: "¿Qué más estás construyendo?", a: "Fuera de mi trabajo dirijo BeezyLabs Technology Solutions y creo mis propios productos. Mira la página de Productos.", emoji: "🧪", keys: ["constru", "producto", "proyecto", "beezy"] },
			{ q: "¿Estás disponible?", a: "Estoy abierto a trabajo freelance. Cuéntame qué es, tu plazo y tu presupuesto.", emoji: "📬", keys: ["disponible", "contratar", "freelance", "contacto", "email", "trabajar"], cta: true },
			{ q: "¿Un dato curioso?", a: "Estudié Matemáticas antes de pasar al software. Quizá por eso me gustan las pruebas y los retrocesos limpios.", emoji: "🎲", keys: ["curioso", "estudio", "carrera", "matematicas", "formacion", "hobby"] },
			{ q: "¿Cuánta experiencia tienes?", a: "Más de 5 años construyendo plataformas web y la infraestructura cloud que las sostiene, en pagos, e-commerce y Web3.", emoji: "📈", keys: ["experiencia", "anos", "tiempo", "senior", "carrera", "desde"] },
			{ q: "¿Cómo trabajamos juntos?", a: "Acordamos el objetivo y qué significa terminado. Construyo con demos semanales, sin sorpresas, y luego desplegamos, monitorizamos y entrego.", emoji: "🤝", keys: ["juntos", "proceso", "empez", "plazo", "metodo", "demo", "pasos"] },
			],
		},
		quips: [
			"En mi máquina funciona.",
			"¿Has probado a apagarlo y volver a encenderlo?",
			"A producción.",
			"Yo leo los logs para que tú no tengas que hacerlo.",
			"Ten siempre un plan de reversión.",
			"Construyamos algo.",
			"Producción es solo staging con usuarios.",
		],
		diagramSteps: ["Un cliente envía una solicitud.", "La API la valida y se hace cargo.", "El trabajo entra en cola y se guarda en la base de datos.", "El resultado se liquida on-chain y se confirma al cliente."],
		diagramTitle:
			"Un cliente llama a una API. La API usa una cola y una base de datos Postgres, y ambas se conectan a Polygon.",
		status: { live: "En vivo", beta: "Beta", building: "En construcción", soon: "Próximamente" },
		form: {
			name: "Nombre",
			email: "Correo electrónico",
			emailPlaceholder: "nombre@empresa.com",
			type: "¿Qué necesitas?",
			message: "Mensaje",
			messagePlaceholder: "Qué estás construyendo, tu plazo y tu presupuesto",
			errName: "Escribe tu nombre.",
			errEmail: "Escribe tu correo electrónico.",
			errEmailInvalid:
				"Escribe un correo válido, como nombre@empresa.com.",
			errMessage: "Cuéntame brevemente qué necesitas.",
			send: "Enviar mensaje",
			sending: "Enviando…",
			sentTitle: "Mensaje enviado",
			sentBody: "Gracias, {name}. Responderé a {email}.",
			mailtoNote:
				"Tu aplicación de correo debería abrirse con el mensaje preparado. Si no, escribe a {email}.",
			failed: "No se pudo enviar. Escríbeme mejor a {email}.",
			subject: "{type}: mensaje de {name}",
		},
		guide: {
		 "label": "Guía",
		 "open": "Pip, el guía. Abrir el menú.",
		 "show": "Volver a llamar al guía",
		 "close": "Cerrar",
		 "hide": "Mandar a Pip lejos",
		 "tipsOn": "Activar consejos",
		 "tipsOff": "Parar consejos",
		 "yes": "Sí",
		 "no": "No, gracias",
		 "notNow": "Ahora no",
		 "next": "Siguiente",
		 "stop": "Parar",
		 "finish": "Terminar",
		 "thanks": "Gracias",
		 "go": "Llévame",
		 "play": "Jugar",
		 "back": "¡Volví!",
		 "intro": "Hola, soy Pip, tu guía. ¿Quieres un recorrido de 30 segundos?",
		 "menu": {
		  "title": "¿Qué te gustaría hacer?",
		  "tour": "Hacer el recorrido",
		  "work": "Ver la experiencia",
		  "contact": "Contactar a Edwin",
		  "game": "Jugar a Tiny Wars"
		 },
		 "tour": [
		  {
		   "id": "services",
		   "text": "Estos son los servicios que se ofrecen, desde liderar un producto hasta la infraestructura cloud."
		  },
		  {
		   "id": "work",
		   "text": "La experiencia, con lo que se construyó y el resultado de cada proyecto."
		  },
		  {
		   "id": "about",
		   "text": "Una biografía corta. La página Sobre mí tiene su stack completo y un retrato que responde preguntas."
		  },
		  {
		   "id": "contact",
		   "text": "Cuenta qué quieres construir, tu plazo y tu presupuesto, y recibirás respuesta."
		  }
		 ],
		 "tourDone": "Ese fue el recorrido. Tócame cuando necesites algo.",
		 "tips": {
		  "services": "Parece que estás viendo los servicios. ¿Te llevo al formulario de contacto?",
		  "work": "¿Curiosidad por cómo lidera Edwin un equipo? La sección de justo debajo lo explica.",
		  "about": "La página Sobre mí tiene un retrato que responde preguntas.",
		  "contact": "Consejo: menciona tu plazo y presupuesto para que la respuesta sea útil.",
		  "form": "¿Escribiendo un mensaje? Di qué quieres construir y para cuándo.",
		  "terminal": "Esa terminal es real. Escribe help para ver qué sabe hacer.",
		  "products": "Cada producto tiene su página, con su estado.",
		  "projects": "Estos son proyectos open source. Cada uno enlaza a GitHub.",
		  "games": "Tiny Wars ya se puede jugar. ¿Probamos una batalla?",
		  "village": "Toca a una personita. Puede recibir nombre y oficio, o no."
		 }
		},
		race: {"name": "Deploy Rush", "eyebrow": "Carreras arcade", "metaDesc": "Deploy Rush: un juego de carreras arcade gratis. Tres vueltas, seis coches, tráfico y nitro. Supera tu mejor tiempo.", "lead": "Corre contra la fecha límite. Tres vueltas, cinco rivales, una carretera llena de tráfico. El acelerador es automático: todo depende de tu dirección, tus frenadas y cuándo quemas el nitro.", "readyTitle": "¿Listo para entregar?", "readyBody": "Sales último. Esquiva el tráfico, recoge los rayos para ganar nitro y cruza la meta primero.", "keys": "Flechas o A / D para girar. Abajo o S para frenar. Espacio o Arriba para el nitro.", "best": "Mejor tiempo", "start": "Empezar carrera", "bestLap": "Mejor vuelta", "record": "¡Nuevo récord personal!", "again": "Correr otra vez", "share": "Copiar mi resultado", "copied": "Copiado", "moreGames": "Más juegos", "soundOn": "Activar sonido", "soundOff": "Silenciar", "controls": "Controles", "left": "Girar a la izquierda", "right": "Girar a la derecha", "brake": "FRENO", "boost": "NITRO", "tip": "Consejo: frena un poco antes de las curvas cerradas. Salirte de la pista te hace perder velocidad.", "shareText": "Terminé {place} de {total} en Deploy Rush en {time}. Supérame:", "places": ["1.er lugar", "2.º lugar", "3.er lugar", "4.º lugar", "5.º lugar", "6.º lugar"], "hud": {"pos": "POSICIÓN", "lap": "VUELTA", "kmh": "KM/H", "nitro": "NITRO", "go": "¡YA!", "bolt": "+NITRO", "finish": "¡META!", "off": "FUERA DE PISTA", "finalLap": "ÚLTIMA VUELTA"}, "pause": "Pausa", "paused": "En pausa", "resume": "Continuar", "restart": "Reiniciar", "level": "Dificultad", "levels": {"easy": "Fácil", "normal": "Normal", "hard": "Difícil"}, "top": "Mejores tiempos"},
		bugHunt: {
		 "name": "Caza diaria de bugs",
		 "eyebrow": "Juego diario",
		 "metaDesc": "Un reto de programación al día, igual para todos. Encuentra el bug con la linterna de Pip.",
		 "lead": "Cinco fragmentos cortos al día, iguales para todos. Cada uno tiene una línea con error. Haz clic en ella.",
		 "intro": "Soy Pip. Sostengo la linterna mientras buscas.",
		 "go": "Bien, primer fragmento. ¿Qué línea está mal?",
		 "right": "¡Lo encontraste!",
		 "wrong": "Esa no. Mira otra vez.",
		 "hintSay": "La linterna ilumina dos líneas. Una de ellas es el bug.",
		 "next": "Siguiente.",
		 "finished": "La caza de hoy terminó. Bien hecho.",
		 "readyTitle": "¿Listo para la caza de hoy?",
		 "readyBody": "{n} fragmentos, un bug cada uno. Los fallos cuestan puntos y la linterna también.",
		 "start": "Empezar la caza",
		 "streak": "Racha: {n} día(s)",
		 "progress": "Fragmento {n} de {total}",
		 "pts": "pts",
		 "find": "Haz clic en la línea con el bug.",
		 "codeLabel": "Fragmento de código",
		 "whyTitle": "Por qué es un bug",
		 "nextBtn": "Siguiente fragmento",
		 "finish": "Ver mi resultado",
		 "lantern": "Usar la linterna (quedan {n})",
		 "doneTitle": "Resultado de hoy",
		 "share": "Copiar mi resultado",
		 "copied": "¡Copiado!",
		 "moreGames": "Más juegos",
		 "comeBack": "Mañana aparece una nueva caza.",
		 "shareText": "Caza de bugs {date}: {score}/{max}, racha {streak}. Juega: {url}",
		 "why": {
		  "offbyone": "<= va un paso más allá del final, y items[items.length] es undefined. Usa <.",
		  "assign": "Un solo = asigna \"admin\" al rol, así que todos pasan. Compara con ===.",
		  "reduce": "Sin valor inicial, reduce sobre un arreglo vacío lanza un error. Pasa 0 como segundo argumento.",
		  "foreach": "forEach no espera callbacks async, así que \"all saved\" aparece demasiado pronto. Usa for...of con await, o Promise.all.",
		  "alias": "Esto no copia el arreglo, apunta al mismo, así que push cambia el original. Usa [...original].",
		  "default": "La lista por defecto se crea una vez y la comparten todas las llamadas. Usa bag=None y crea una lista dentro de la función.",
		  "sql": "Unir la entrada del usuario a la consulta permite inyección SQL. Usa una consulta parametrizada.",
		  "var": "var se comparte en todo el bucle, así que cada callback ve el último i (3). Usa let."
		 }
		},
		playPage: {
		 "title": "Tiny Wars",
		 "lead": "Defiende tu castillo y derriba el suyo. Tres minutos por batalla, y cada batalla suma gloria a tu bando.",
		 "metaDesc": "Juega a Tiny Wars: una batalla de castillos de tres minutos. Elige un bando y lucha en la guerra semanal.",
		 "canvasLabel": "El campo de batalla: tu castillo a la izquierda, el enemigo a la derecha, con pequeñas tropas marchando entre ambos.",
		 "quit": "Abandonar la batalla",
		 "lobby": {
		  "nameLabel": "Tu nombre",
		  "namePlaceholder": "Pequeño Comandante",
		  "sideLabel": "Elige tu bando",
		  "diffLabel": "Dificultad",
		  "diff": {
		   "easy": "Fácil",
		   "normal": "Normal",
		   "hard": "Difícil"
		  },
		  "start": "Empezar batalla"
		 },
		 "how": {
		  "title": "Cómo jugar",
		  "steps": [
		   "Gasta oro en tropas. El oro crece solo.",
		   "Los caballeros vencen a magos y panaderos de cerca, los arqueros disparan a los caballeros desde lejos, los magos aplastan multitudes y los panaderos curan al ejército.",
		   "Toca el cuerno para lanzar a tu ejército. Derriba su castillo, o ten el más fuerte cuando acabe el tiempo."
		  ],
		  "keys": "Teclas: 1 a 4 envían tropas, H toca el cuerno."
		 },
		 "hud": {
		  "gold": "Oro",
		  "horn": "Cuerno de guerra",
		  "time": "Tiempo restante",
		  "you": "Tú",
		  "enemy": "Enemigo",
		  "ready": "Listo"
		 },
		 "units": {
		  "knight": "Caballero",
		  "archer": "Arquero",
		  "wizard": "Mago",
		  "baker": "Panadero"
		 },
		 "result": {
		  "win": "¡Victoria!",
		  "lose": "Derrota",
		  "draw": "Empate",
		  "glory": "Gloria ganada: {n}",
		  "kills": "Tropas enemigas vencidas: {n}",
		  "castle": "Tu castillo está al {n}%",
		  "time": "Duración de la batalla: {n} segundos",
		  "offline": "Modo práctica: tu gloria se guarda en este dispositivo. Se unirá a la guerra compartida cuando se active el servidor.",
		  "sending": "Sumando tu gloria a la guerra…",
		  "sent": "Tu gloria se sumó a la guerra semanal.",
		  "failed": "No se pudo contactar con el servidor de la guerra. Tu gloria se guarda en este dispositivo.",
		  "locked": "Estás fijado a tu primer bando esta semana, así que la gloria fue para él.",
		  "slow": "Demasiadas batallas demasiado rápido. Esta solo cuenta en este dispositivo.",
		  "record": "Tu marca: {w} victorias en {b} batallas, {g} de gloria.",
		  "again": "Luchar otra vez",
		  "change": "Cambiar de bando"
		 },
		 "war": {
		  "title": "La guerra semanal",
		  "lead": "Cada batalla suma gloria a tu bando. El marcador se reinicia cada lunes.",
		  "offline": "Modo práctica por ahora: el marcador compartido aparecerá cuando se active el servidor de la guerra.",
		  "next": "Próximamente: batallas en directo contra otros jugadores.",
		  "village": "Visitar la aldea",
		  "back": "Volver a los juegos"
		 }
		},
		villagePage: {
		 "title": "Tiny Wars: la aldea",
		 "lead": "Aquí vive la gente diminuta. Míralos trabajar, discutir e ir a la guerra, y conoce al reparto.",
		 "metaDesc": "La aldea de Tiny Wars: conoce a la gente diminuta y a los personajes del juego.",
		 "stageTitle": "La aldea",
		 "stageLabel": "Una aldea con casas y árboles donde pasean personitas.",
		 "stageHint": "Toca a un aldeano para darle un nombre y un oficio, o acabar con él. ¿Se esconden? Usa el botón de abajo a la izquierda para traerlos de vuelta.",
		 "castTitle": "El reparto",
		 "castLead": "Ocho personajes viven aquí hoy. Toca a alguien en la aldea y quizá se convierta en uno de ellos.",
		 "stats": {
		  "hp": "PV",
		  "power": "Fuerza",
		  "reach": "Alcance",
		  "speed": "Velocidad"
		 },
		 "melee": "Cuerpo a cuerpo",
		 "ranged": "A distancia",
		 "roles": [
		  {
		   "name": "Caballero",
		   "blurb": "Firme y resistente. Lidera la carga cuando suena el cuerno de guerra."
		  },
		  {
		   "name": "Mago",
		   "blurb": "Fulmina enemigos a distancia y es frágil de cerca."
		  },
		  {
		   "name": "Panadero",
		   "blurb": "Se levanta antes del alba y pelea con el rodillo si lo provocan."
		  },
		  {
		   "name": "Constructor",
		   "blurb": "Levanta muros y arregla tejados. Sorprendentemente duro."
		  },
		  {
		   "name": "Granjero",
		   "blurb": "Mantiene alimentada la aldea. No viene a pelear."
		  },
		  {
		   "name": "Bardo",
		   "blurb": "Ágil, con una canción para cada ocasión."
		  },
		  {
		   "name": "Mercader",
		   "blurb": "Sabe el precio de todo, hasta el de la paz."
		  },
		  {
		   "name": "Arquero",
		   "blurb": "Mantiene la distancia y el pulso firme."
		  }
		 ],
		 "lockedTitle": "Por llegar",
		 "lockedLead": "Vienen más personajes. Algunos no son lo que esperas.",
		 "locked": [
		  "Sanador",
		  "Pícaro",
		  "Chamán",
		  "Domador de dragones",
		  "Robot",
		  "Ninja"
		 ],
		 "lockedBadge": "Próximamente",
		 "follow": "Seguir el progreso",
		 "back": "Volver a los juegos"
		},
		gamesPage: {
		 "title": "Juegos",
		 "lead": "Pequeños juegos en línea, construidos uno a uno. El primero está en marcha y los demás están en cola.",
		 "metaDesc": "Juegos en línea de Edwin Anajemba. Tiny Wars está en marcha, con más en cola.",
		 "nowTitle": "En marcha",
		 "nextTitle": "Próximos",
		 "notify": "Avísame",
		 "follow": "Seguir el progreso",
		 "peek": "Conocer a la gente diminuta",
		 "play": "Jugar",
		 "tags": {
		  "realtime": "Tiempo real",
		  "racing": "Carreras arcade",
		  "daily": "Diario",
		  "solo": "Solo + clasificación",
		  "canvas": "Lienzo compartido",
		  "live": "Evento en vivo"
		 },
		 "items": {
		  "tiny-wars": {
		   "name": "Tiny Wars",
		   "pitch": "Un mundo compartido de gente diminuta. Elige rojo, azul o verde, crea un personaje y pelea la guerra semanal por tu bando."
		  },
		  "daily-bug-hunt": {
		   "name": "Daily Bug Hunt",
		   "pitch": "Un acertijo de programación al día, igual para todos. Encuentra el bug, mantén tu racha y comparte tu resultado."
		  },
		  "deploy-rush": {
		   "name": "Deploy Rush",
		   "pitch": "Tres vueltas, cinco rivales y una carretera llena de tráfico. Gira, frena y quema el nitro para batir tu récord."
		  },
		  "code-race": {
		   "name": "Code Race",
		   "pitch": "Compite en directo contra otras personas con fragmentos de código reales y sube en la clasificación."
		  },
		  "tiny-kingdom": {
		   "name": "Tiny Kingdom",
		   "pitch": "Toca para hacer crecer una aldea que rinde incluso cuando no estás. Comercia con amigos y llega a lo más alto."
		  },
		  "pixel-canvas": {
		   "name": "Pixel Canvas",
		   "pitch": "Un lienzo enorme, un píxel cada vez. Únete a un equipo y conquista territorio."
		  },
		  "quiz-night": {
		   "name": "Quiz Night",
		   "pitch": "Un quiz semanal en directo con rondas africanas y de tecnología, clasificación y premios financiados por patrocinadores."
		  }
		 }
		},
		productsPage: {
			title: "Productos que construyo",
			lead: "Cada producto es independiente. Abre uno para ver qué hace, para quién es y en qué punto está.",
			empty:
				"Los productos aparecerán aquí cuando se lancen. {link} para enterarte primero.",
			getInTouch: "Ponte en contacto",
			metaDesc:
				"Productos de software creados por Edwin Anajemba, con su estado y enlaces.",
		},
		productDetail: {
			openProduct: "Abrir producto",
			getNotified: "Recibir aviso",
			askQuestion: "Hacer una pregunta",
			whoFor: "Para quién es",
			whatItDoes: "Qué hace",
			screenshot: "Captura de pantalla de {name}",
		},
		projectsPage: {
			tab: "Código",
			title: "Código en GitHub",
			lead: "Proyectos seleccionados: microservicios, apps en tiempo real, autenticación, APIs financieras, ML y smart contracts.",
			viewCode: "Ver código",
			metaDesc:
				"Código seleccionado de Edwin Anajemba: microservicios NestJS, apps en tiempo real, autenticación, APIs financieras, machine learning y contratos Solidity.",
		},
		contactPage: {
			tab: "Contacto",
			metaDesc:
				"Contacta con Edwin Anajemba para proyectos freelance, liderazgo de producto o colaboraciones.",
			aboutProduct: "Sobre {name}",
			backTo: "Volver a {name}",
			productLead:
				"Deja tus datos y te avisaré de cómo avanza.",
			alt: "También puedes escribir directamente: {email}",
			productMessage: "Me gustaría saber más sobre {name}.",
		},
		notFound: {
			tab: "Página no encontrada",
			title: "Página no encontrada",
			lead: "Esa página no existe o se ha movido.",
			back: "Volver al inicio",
		},
	},
	site: {
		hero: {
			headline: "Ingeniero de software full stack.",
			lead: "Lidero el equipo de producto en JointEarn y construyo las plataformas web y la infraestructura en la nube detrás de los productos, desde pagos hasta Web3.",
		},
		response: [
			["role", "Líder de equipo de producto"],
			["company", "JointEarn"],
			["focus", "web + infraestructura"],
			["experience", "5+ años"],
			["open_to", "freelance"],
		],
		proof: [
			{ text: "Construyó el backend de comercio electrónico, de 2021 a 2024." },
			{ text: "Contratos Hyperledger conectados a un backend en Python." },
			{ text: "Lidera el equipo de producto desde octubre de 2026." },
		],
		services: {
			title: "Lo que puedo hacer por ti",
			lede: "Elige uno o combínalos. Abre un servicio para ver qué incluye.",
			items: [
				{
					title: "Liderar la construcción de un producto",
					text: "Llevo un producto del alcance a producción: la arquitectura, el equipo, la entrega y la infraestructura en la que corre.",
					included: [
						"Alcance del producto y hoja de ruta",
						"Arquitectura y dirección técnica",
						"Planificación de sprints y demos semanales",
						"Traspaso y documentación",
					],
				},
				{
					title: "Plataformas web y APIs",
					text: "Frontends en React y Next.js con backends en Node.js/TypeScript y Python sobre PostgreSQL.",
					included: [
						"Aplicaciones web en React y Next.js",
						"Diseño y desarrollo de APIs REST",
						"Esquema de base de datos y migraciones",
						"Integraciones con terceros y webhooks",
					],
				},
				{
					title: "Nube e infraestructura",
					text: "AWS, Docker y pipelines de CI/CD que hacen rutinarios los despliegues y observable la producción.",
					included: [
						"Despliegues en AWS: App Runner, ECR, S3, RDS, SES",
						"Pipelines con Docker y GitHub Actions",
						"Monitorización de latencia y fiabilidad",
						"Configuración de entornos y planes de migración",
					],
				},
				{
					title: "Pagos, Web3 e IA",
					text: "Flujos de pago, contratos Solidity en Polygon y funciones con Claude.",
					included: [
						"Integración de proveedores de pago y reintentos de webhooks",
						"Contratos inteligentes integrados con tu backend Web2",
						"Funciones LLM basadas en la API de Claude",
					],
				},
			],
		},
		process: {
			title: "Cómo trabajamos juntos",
			steps: [
				{ title: "Definir", text: "Acordamos el objetivo y qué significa «terminado»." },
				{ title: "Construir", text: "Demos semanales, para que no haya sorpresas." },
				{ title: "Lanzar", text: "Desplegar, monitorizar y traspasar." },
				{ title: "Dar soporte", text: "Correcciones y la siguiente iteración." },
			],
		},
		work: {
			title: "Trayectoria",
			items: [
				{
					tag: "Plataforma de entretenimiento digital, interacción social y comercio electrónico. De 2025 a hoy.",
					role: "Ingeniero backend, luego full stack, ahora líder de equipo de producto. Superviso a los desarrolladores, sigo el progreso y me aseguro de que las entregas salgan. Sigo a cargo de la entrega del frontend en React y del backend en Node.js/TypeScript.",
					outcome: "El backend es el sistema de referencia de la actividad de los usuarios, la interacción y las transacciones.",
				},
				{
					tag: "Plataforma SaaS empresarial. 2024 a 2025.",
					role: "Construyó servicios backend y capas de acceso a datos en Node.js y Python sobre PostgreSQL.",
					outcome: "Redujo los tiempos de respuesta en torno a un 25 % optimizando consultas SQL y vistas de reportes.",
				},
				{
					tag: "Plataforma de verificación de emisiones de carbono. 2024 a 2025, contrato.",
					role: "Construyó contratos inteligentes en Hyperledger y los integró con un backend en Python (FastAPI) y APIs que reciben datos de un dispositivo de seguimiento embebido.",
					outcome: "Registros de emisiones auditables para una plataforma de cumplimiento ESG.",
				},
				{
					name: "Cruva (antes UpTk)",
					tag: "Marketplace de comercio electrónico. 2024, contrato.",
					role: "Construyó los flujos de comprador y vendedor en Vue.js y desplegó servicios backend en AWS.",
					outcome: "Un marketplace con más de 2000 usuarios y unos 10 000 $ en transacciones mensuales.",
				},
				{
					tag: "Plataforma de comercio minorista en línea. 2021 a 2024.",
					role: "Ingeniero backend, luego full stack. Construyó los sistemas de catálogo, pedidos y pagos mientras la plataforma pasaba a multivendedor, y después reconstruyó el frontend en Next.js.",
					outcome: "APIs al servicio de clientes web y móviles, con miles de transacciones diarias.",
				},
				{
					tag: "Plataforma federal nigeriana de seguimiento de proyectos. Proyecto de cliente, en vivo.",
					role: "Trabajó en la aplicación web de la plataforma, que permite a los ciudadanos seguir proyectos públicos y reportar avances.",
				},
				{
					tag: "Organización sin ánimo de lucro, voluntariado. De 2025 a hoy. En vivo.",
					role: "Diseñó la arquitectura backend de las plataformas internas. Redactó los requisitos de producto, las guías de ingeniería y el plan de migración de infraestructura, y orienta a desarrolladores junior.",
				},
			],
		},
		diagram: {
			title: "Cómo construyo",
			lede: "Todo proyecto empieza como un diagrama como este.",
		},
		leadership: {
			title: "Cómo lidero",
			text: "Lidero la ingeniería en JointEarn: arquitectura, revisión de código, entrega y la plataforma de producción sobre la que lanza el equipo. Vengo del backend, así que tomo juntas las decisiones de producto e infraestructura: qué construimos, cómo se despliega y cómo se mantiene en pie.",
			principles: [
				"Dominar la arquitectura y dejar las decisiones por escrito.",
				"Lanzar en pasos pequeños y fáciles de revertir.",
				"Tratar el despliegue y la monitorización como parte de la función.",
			],
		},
		about: {
			title: "Sobre mí",
			text: [
				"Soy líder de equipo de producto e ingeniero, con más de 5 años de experiencia construyendo plataformas web y la infraestructura en la nube que las sostiene, en pagos, comercio electrónico y Web3.",
				"Estoy en África y trabajo con equipos de cualquier lugar. Fuera de mi trabajo dirijo BeezyLabs Technology Solutions, donde construyo y lanzo mis propios productos de software.",
			],
			skills: [
				{ group: "Backend" },
				{ group: "Frontend" },
				{ group: "Datos" },
				{ group: "Nube" },
				{ group: "Web3" },
				{
					group: "IA",
					items: [
						"Integración de la API de Claude",
						"Desarrollo asistido por IA con Cursor, Claude Code y GitHub Copilot, con revisión de código y pruebas sobre todo lo que produce",
					],
				},
			],
			education: {
				degree: "Licenciatura en Matemáticas, Federal University Oye-Ekiti, Nigeria (2013 a 2017)",
				certs: [
					"Especialización en Programación con Python 3, Universidad de Míchigan",
					"Fundamentos de Programación en Java e Ingeniería de Software, Universidad Duke",
					"Blockchain, Universidad de Buffalo",
				],
			},
		},
		contact: {
			title: "¿Tienes algo que construir?",
			lede: "Cuéntame qué es, tu plazo y tu presupuesto.",
			collabTypes: [
				"Proyecto freelance",
				"Líder de producto a contratar",
				"Contratos inteligentes y Web3",
				"Mentoría",
				"Otra cosa",
			],
		},
	},
	products: {
		"beezylabs-store": {
			pitch: "Una pequeña tienda con el software, las integraciones, las plantillas y los scripts que construyo.",
			audience: "Desarrolladores y equipos pequeños que quieren código listo para usar",
			highlights: ["Descargas inmediatas con una clave de licencia por compra", "Pago con tarjeta, nairas o USDC", "Sin contraseñas: entra con un enlace de un solo uso por correo"],
		},
		beezyapply: {
			pitch: "Optimización de CV con IA para quienes buscan empleo en Nigeria.",
			audience: "Personas que buscan empleo en Nigeria",
		},
	},
	projects: [
		"Microservicios gRPC en NestJS: servicios de usuario y billetera con débitos seguros por transacción, Prisma sobre PostgreSQL, Docker, CI y pruebas de extremo a extremo.",
		"Chat en tiempo real uno a uno: frontend en React y TypeScript, backend en Express y Socket.io, mensajes guardados en PostgreSQL, probado y compilado en CI.",
		"Sistema de predicción de partidos de fútbol: modelos XGBoost y LightGBM, detección de apuestas de valor con cuotas en vivo y predicciones diarias publicadas con GitHub Actions.",
		"Contratos Solidity para Recylox, una dApp de reciclaje: un token ERC20 y registro, depósitos, validación y pagos de recicladores y recolectores, con Hardhat.",
		"Backend de autenticación por tokens: registro, inicio de sesión, restablecimiento de contraseña con tokens en Redis, límite de peticiones, docs Swagger, Docker y configuraciones de despliegue.",
		"APIs de estado de flujo de caja y conciliación bancaria construidas con Node.js, Express y PostgreSQL.",
		"Backend de API REST para Palimart Cosmetics, parte de la plataforma de comercio electrónico cuyo backend gestioné durante tres años.",
	],
};

export default es;
