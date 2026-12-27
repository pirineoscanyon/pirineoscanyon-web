/* Pirineos Canyon · idiomas del área del participante (ES / EN / PT)
   Traduce los textos de la interfaz al dibujarse. El contenido que viene de la
   base de datos (títulos, reseñas, descripciones) se muestra como se escribió. */
(function(){
'use strict';
var LANGS=['es','en','pt'],LANG='es';
try{var s=localStorage.getItem('pcLang');if(LANGS.indexOf(s)>=0)LANG=s;else{var n=(navigator.language||'es').slice(0,2).toLowerCase();if(LANGS.indexOf(n)>=0)LANG=n}}catch(e){}

/* exactos: [es, en, pt] */
var D=[
["Avisa a la organización. Verá qué barranco es, quiénes sois y vuestros teléfonos.", "Alert the organisers. They will see which canyon it is, who you are and your phone numbers.", "Avisa a organização. Verá qual é o canyon, quem são e os vossos telefones."],
["El aviso necesita internet: si no hay conexión, se enviará al recuperar la señal. En una emergencia grave, el teléfono es el 112.", "The alert needs internet: with no connection, it will be sent when the signal is back. In a serious emergency, the number is 112.", "O aviso precisa de internet: sem ligação, será enviado quando houver rede. Numa emergência grave, o número é o 112."],
["¿Ha pasado algo?", "Has something happened?", "Aconteceu alguma coisa?"],
["🆘 Necesitamos ayuda", "🆘 We need help", "🆘 Precisamos de ajuda"],
["Necesitamos ayuda", "We need help", "Precisamos de ajuda"],
["Vamos con retraso, estamos bien", "We are running late, we are fine", "Vamos atrasados, estamos bem"],
["Falsa alarma, estamos bien", "False alarm, we are fine", "Falso alarme, estamos bem"],
["📞 Llamar al 112", "📞 Call 112", "📞 Ligar para o 112"],
["Llamar al 112", "Call 112", "Ligar para o 112"],
["📞 Llamar a la organización", "📞 Call the organisers", "📞 Ligar para a organização"],
["Llamar a la organización", "Call the organisers", "Ligar para a organização"],
["1. Si hay alguien herido o en peligro, llama primero al 112.", "1. If anyone is hurt or in danger, call 112 first.", "1. Se alguém estiver ferido ou em perigo, liga primeiro para o 112."],
["2. Avisa a la organización.", "2. Alert the organisers.", "2. Avisa a organização."],
["Verá qué barranco es, quiénes sois y vuestros teléfonos.", "They will see which canyon it is, who you are and your phone numbers.", "Verá qual é o canyon, quem são e os vossos telefones."],
["Enviar el aviso a la organización", "Send the alert to the organisers", "Enviar o aviso à organização"],
["Este aviso necesita internet. Sin cobertura de tu compañía, prueba igualmente a llamar al 112: puede entrar por la red de otra.", "This alert needs internet. With no signal from your operator, try calling 112 anyway: it may go through another network.", "Este aviso precisa de internet. Sem rede da tua operadora, tenta na mesma ligar para o 112: pode passar pela rede de outra."],
["Tu aviso aún NO se ha enviado: no hay conexión.", "Your alert has NOT been sent yet: there is no connection.", "O teu aviso ainda NÃO foi enviado: não há ligação."],
["Se enviará solo en cuanto haya señal. No cierres esta página.", "It will be sent automatically as soon as there is signal. Do not close this page.", "Será enviado automaticamente assim que houver rede. Não feches esta página."],
["✓ La organización ha visto el aviso.", "✓ The organisers have seen the alert.", "✓ A organização viu o aviso."],
["La organización ha visto el aviso.", "The organisers have seen the alert.", "A organização viu o aviso."],
["La organización todavía no ha confirmado que lo ha visto. Llama también por teléfono.", "The organisers have not confirmed they have seen it yet. Phone them as well.", "A organização ainda não confirmou que o viu. Liga também por telefone."],
["La organización sabe que estáis bien y que tardaréis más. Al salir, pulsa «Hemos terminado».", "The organisers know you are fine and will take longer. When you are out, press “We have finished”.", "A organização sabe que estão bem e que vão demorar mais. Ao sair, carrega em «Terminámos»."],
["Aviso enviado a la organización", "Alert sent to the organisers", "Aviso enviado à organização"],
["✓ Aviso enviado a la organización", "✓ Alert sent to the organisers", "✓ Aviso enviado à organização"],
["Aviso retirado", "Alert withdrawn", "Aviso retirado"],
["Tu sesión se ha cerrado: el aviso no se ha enviado. Llama por teléfono.", "You have been signed out: the alert was not sent. Please phone.", "A tua sessão terminou: o aviso não foi enviado. Liga por telefone."],
["Pulsa otra vez para retirar el aviso", "Press again to withdraw the alert", "Carrega outra vez para retirar o aviso"],
["Ir a la ficha del barranco", "Go to the canyon page", "Ir para a ficha do canyon"],
["Tu barranco de ahora", "Your canyon now", "O teu canyon de agora"],
["Ver mi turno y mi grupo", "See my slot and group", "Ver o meu turno e grupo"],
["Usa el correo con el que te inscribiste. Te mandamos un enlace para entrar, sin contraseña.", "Use the email you registered with. We will send you a link to sign in, no password needed.", "Usa o e-mail com que te inscreveste. Enviamos-te um link para entrar, sem palavra-passe."],
["Se han pedido demasiados enlaces. Inténtalo dentro de un rato.", "Too many links requested. Try again in a while.", "Foram pedidos demasiados links. Tenta daqui a pouco."],
["Ese correo no parece correcto. Revísalo.", "That email does not look right. Please check it.", "Esse e-mail não parece correto. Verifica-o."],
["No hemos podido enviar el enlace. Inténtalo otra vez.", "We could not send the link. Please try again.", "Não conseguimos enviar o link. Tenta outra vez."],
["No hay conexión. Inténtalo otra vez.", "No connection. Please try again.", "Sem ligação. Tenta outra vez."],
["No hay conexión.", "No connection.", "Sem ligação."],
["Reintentar", "Retry", "Tentar de novo"],
["Aviso de la organización", "Notice from the organisers", "Aviso da organização"],
["✓ Check-in hecho", "✓ Check-in done", "✓ Check-in feito"],
["Check-in hecho", "Check-in done", "Check-in feito"],
["Hecho ✓", "Done ✓", "Feito ✓"],
["Hecho", "Done", "Feito"],
["Buscando…", "Searching…", "A procurar…"],
["Esa persona aún no ha hecho el check-in", "That person has not checked in yet", "Essa pessoa ainda não fez o check-in"],
["ya está apuntado/a a otra cosa a esa hora o a este barranco", "already signed up for something else at that time or for this canyon", "já está inscrito/a noutra coisa a essa hora ou neste canyon"],
["Escribe el código de cada persona. Verá la invitación al entrar en su área privada y su plaza queda reservada hasta que conteste.", "Enter each person's code. They will see the invitation in their private area and their place is held until they answer.", "Escreve o código de cada pessoa. Verá o convite ao entrar na sua área privada e o lugar fica reservado até responder."],
["Si quitas tu turno se anula para todo tu grupo. Pulsa «Quitar mi turno» otra vez para confirmarlo.", "If you cancel your slot it is cancelled for your whole group. Press “Cancel my slot” again to confirm.", "Se cancelares o teu turno, é cancelado para todo o teu grupo. Carrega outra vez no botão para confirmar."],
["Has salido del grupo", "You have left the group", "Saíste do grupo"],
["Turno quitado", "Slot cancelled", "Turno cancelado"],
["Turno reservado", "Slot booked", "Turno reservado"],
["Invitación enviada", "Invitation sent", "Convite enviado"],
["Primero tienes que hacer el check-in", "You need to check in first", "Primeiro tens de fazer o check-in"],
["Turno completo", "Slot full", "Turno completo"],
["Actividad completa", "Activity full", "Atividade completa"],
["Ya estás apuntado", "You are already signed up", "Já estás inscrito"],
["Coincide con otra actividad a la que ya estás apuntado", "It clashes with another activity you are signed up for", "Coincide com outra atividade em que já estás inscrito"],
["Ese turno coincide con otra cosa a la que ya estás apuntado. Bórrate antes de la otra.", "That slot clashes with something you are already signed up for. Leave the other one first.", "Esse turno coincide com outra coisa em que já estás inscrito. Sai primeiro da outra."],
["Esa hora coincide con otra actividad a la que ya estás apuntado. Bórrate antes de la otra.", "That time clashes with another activity you are signed up for. Leave the other one first.", "Essa hora coincide com outra atividade em que já estás inscrito. Sai primeiro da outra."],
["La invitación ha caducado", "The invitation has expired", "O convite expirou"],
["Esta invitación ya no está pendiente", "This invitation is no longer pending", "Este convite já não está pendente"],
["El grupo ya ha salido o no existe", "The group has already left or no longer exists", "O grupo já saiu ou já não existe"],
["El grupo ya ha salido", "The group has already left", "O grupo já saiu"],
["Es demasiado tarde para invitar a este turno", "It is too late to invite people to this slot", "É demasiado tarde para convidar para este turno"],
["la organización", "the organisers", "a organização"],
["La organización", "The organisers", "A organização"],
["Todos los barrancos", "All canyons", "Todos os canyons"],
["correo de confirmación enviado", "confirmation email sent", "e-mail de confirmação enviado"],
["Escribe el código de cada persona. Recibirá un correo para aceptar y su plaza queda reservada hasta entonces.", "Enter each person's code. They will get an email to accept and their place is held until then.", "Escreve o código de cada pessoa. Receberá um e-mail para aceitar e o seu lugar fica reservado até lá."],
["solo quedaba tu plaza en este turno, no se pueden añadir acompañantes", "only your place was left in this slot, so you cannot add anyone", "só restava o teu lugar neste turno, não podes acrescentar ninguém"],
["confirmado/a", "confirmed", "confirmado/a"],
["pendiente", "pending", "pendente"],
["ha rechazado la invitación", "declined the invitation", "recusou o convite"],
["se le ha pasado la hora", "ran out of time", "deixou passar o prazo"],
["Cancelar invitación", "Cancel invitation", "Cancelar convite"],
["Invitar otra vez", "Invite again", "Convidar outra vez"],
["Son 3 cifras, por ejemplo 007", "It is 3 digits, e.g. 007", "São 3 algarismos, por exemplo 007"],
["Ese código eres tú", "That code is you", "Esse código és tu"],
["No existe ese código", "That code does not exist", "Esse código não existe"],
["Es demasiado tarde para invitar a este turno.", "It is too late to invite people to this slot.", "É demasiado tarde para convidar para este turno."],
["Invitación cancelada. Se ha liberado la plaza", "Invitation cancelled. The place has been released", "Convite cancelado. O lugar foi libertado"],
["Grupo guardado", "Group saved", "Grupo guardado"],
["Vas en el grupo de", "You are in the group of", "Vais no grupo de"],
["(invitación aceptada). Quien te invitó gestiona el grupo y marca la salida; tú también puedes hacerlo el día del barranco.", "(invitation accepted). The person who invited you manages the group and marks the start; you can also do it on the day.", "(convite aceite). Quem te convidou gere o grupo e marca a saída; tu também o podes fazer no dia."],
["El día del barranco", "On the day", "No dia do canyon"],
["Cuando empiece tu turno,", "When your slot starts,", "Quando começar o teu turno,"],
["alguien de tu grupo tiene que pulsar «Empezamos»", "someone in your group must press “Start”", "alguém do teu grupo tem de carregar em «Começamos»"],
["y, al volver, «Hemos terminado». El botón se activa", "and, when you are back, “We have finished”. The button becomes active", "e, ao voltar, «Terminámos». O botão fica ativo"],
["1 hora antes", "1 hour before", "1 hora antes"],
["(a las", "(at", "(às"],
["aquí mismo y desde tu turno en Programa. Basta con que lo pulse una persona.", "right here and from your slot in the Schedule. Only one person needs to press it.", "aqui mesmo e a partir do teu turno no Programa. Basta que uma pessoa carregue."],
["Empezamos", "Start", "Começamos"],
["Hemos terminado", "We have finished", "Terminámos"],
["Pendiente de salir", "Not started yet", "Ainda não saiu"],
["En ruta", "On the way", "Em curso"],
["Terminado", "Finished", "Terminado"],
["¡Barranco completado!", "Canyon completed!", "Canyon concluído!"],
["Cualquier persona de tu grupo puede marcarlo, por si quien organiza no tiene cobertura. Solo cuenta la primera vez que se pulsa.", "Anyone in your group can mark it, in case the organiser has no signal. Only the first press counts.", "Qualquer pessoa do teu grupo o pode marcar, caso quem organiza não tenha rede. Só conta a primeira vez."],
["A menos de 1 hora del turno ya no se puede quitar.", "Less than 1 hour before the slot it can no longer be cancelled.", "A menos de 1 hora do turno já não se pode cancelar."],
["Topografía, acceso y reseña", "Topo, access and description", "Topografia, acesso e descrição"],
["Sin topografía todavía", "No topo yet", "Ainda sem topografia"],
["Pulsa para decir a qué hora llegas","Tap to say what time you arrive","Toca para dizer a que horas chegas"],
["Pulsa una charla o actividad para ver el detalle y apuntarte (las informativas no necesitan inscripción). En el check-in puedes decir a qué hora llegarás.","Tap a talk or activity to see the details and sign up (information-only ones do not need sign-up). In check-in you can say what time you will arrive.","Toca numa palestra ou atividade para ver os detalhes e te inscreveres (as informativas não precisam de inscrição). No check-in podes dizer a que horas chegas."],["Tu turno de barranco","Your canyon slot","O teu turno de canyon"],
["Aceptar","Accept","Aceitar"],["Rechazar","Decline","Recusar"],
["Invitación a un barranco","Canyon invitation","Convite para um canyon"],["te ha invitado a","has invited you to","convidou-te para"],["tu plaza está reservada hasta entonces","your place is held until then","o teu lugar está reservado até lá"],
["Se ha liberado tu plaza. Si aún quieres ir, pídele que te invite otra vez.","Your place has been released. If you still want to go, ask them to invite you again.","O teu lugar foi libertado. Se ainda quiseres ir, pede que te convide outra vez."],
["invitación enviada, tiene 1 hora para aceptar","invitation sent, they have 1 hour to accept","convite enviado, tem 1 hora para aceitar"],["al guardar le llegará la invitación y tendrá 1 hora para aceptar","they will get the invitation when you save and will have 1 hour to accept","ao guardar, receberá o convite e terá 1 hora para aceitar"],
["Protección de datos", "Data protection", "Proteção de dados"],
["He leído la", "I have read the", "Li a"],
["política de privacidad", "privacy policy", "política de privacidade"],
["Acepto que la organización use las alergias, intolerancias y necesidades de menú indicadas solo para preparar la cena.", "I agree to the organisation using the allergies, intolerances and menu needs indicated only to prepare the dinner.", "Aceito que a organização use as alergias, intolerâncias e necessidades de menu indicadas apenas para preparar o jantar."],
["Usaremos tus datos para gestionar tu inscripción y tu participación en el encuentro. Puedes acceder a ellos, corregirlos o pedir que los borremos escribiendo a pirineoscanyon@gmail.com.", "We will use your details to manage your registration and your participation in the event. You can access them, correct them or ask us to delete them by writing to pirineoscanyon@gmail.com.", "Usaremos os teus dados para gerir a tua inscrição e a tua participação no encontro. Podes aceder a eles, corrigi-los ou pedir que os apaguemos escrevendo para pirineoscanyon@gmail.com."],
["Volver y revisar los datos", "Go back and check the details", "Voltar e rever os dados"],
["Las inscripciones están cerradas.", "Registration is closed.", "As inscrições estão fechadas."],
["Se han agotado las plazas. Si queda alguna libre, volveremos a abrir las inscripciones.", "All places have been taken. If any become free, we will reopen registration.", "Os lugares esgotaram. Se algum ficar livre, voltaremos a abrir as inscrições."],
["Falta algún dato o no es válido. Vuelve y revísalo.", "Some information is missing or not valid. Go back and check it.", "Falta algum dado ou não é válido. Volta e revê."],
["Algún correo electrónico no es válido. Vuelve y revísalo.", "An email address is not valid. Go back and check it.", "Algum e-mail não é válido. Volta e revê."],
["Falta confirmar que tienes el permiso de las demás personas.", "You still need to confirm you have the other people's permission.", "Falta confirmar que tens a autorização das outras pessoas."],
["Falta aceptar la política de privacidad.", "You still need to accept the privacy policy.", "Falta aceitar a política de privacidade."],
["Falta aceptar el uso de las alergias e intolerancias.", "You still need to accept the use of allergies and intolerances.", "Falta aceitar o uso das alergias e intolerâncias."],
["No se ha podido enviar. Comprueba tu conexión y vuelve a intentarlo.", "It could not be sent. Check your connection and try again.", "Não foi possível enviar. Verifica a tua ligação e tenta novamente."],
['Club al que perteneces','Club you belong to','Clube a que pertences'],
['Ninguno','None','Nenhum'],
['Otro','Other','Outro'],
['Nombre de tu club (vacío si no tienes)','Your club’s name (leave blank if none)','Nome do teu clube (vazio se não tiveres)'],
['Campo obligatorio','Required field','Campo obrigatório'],
['Nombre de tu club','Your club’s name','Nome do teu clube'],
['Club CAS','CAS Club','Clube CAS'],
['Club Nabaín','Nabaín Club','Clube Nabaín'],
['Confirmar inscripción','Confirm registration','Confirmar inscrição'],
['Pago','Payment','Pagamento'],
['Tipo de inscripción','Registration type','Tipo de inscrição'],
['Participante','Participant','Participante'],
['Colaborador (marca)','Partner (brand)','Colaborador (marca)'],
['Ponente','Speaker','Orador'],
['Tu inscripción es individual. El pago se hace con tarjeta (pago online) y la plaza queda reservada cuando la organización lo confirma.','Your registration is individual. Payment is by card (online) and your place is reserved once the organisation confirms it.','A tua inscrição é individual. O pagamento é por cartão (online) e a vaga fica reservada quando a organização o confirmar.'],
['Para marcas colaboradoras. La organización revisará la solicitud antes de aceptarla.','For partner brands. The organisation will review the request before accepting it.','Para marcas colaboradoras. A organização analisará o pedido antes de o aceitar.'],
['Los ponentes no pagan inscripción, pero rellenan igualmente sus datos. La organización revisará la solicitud antes de aceptarla.','Speakers do not pay, but still fill in their details. The organisation will review the request before accepting it.','Os oradores não pagam inscrição, mas preenchem os seus dados. A organização analisará o pedido antes de o aceitar.'],
['Marca','Brand','Marca'],
['Personas del grupo','People in the group','Pessoas do grupo'],
['Rellenarás los datos de todas las personas de tu marca que vengan al encuentro. Cada una recibirá su propio código y camiseta. El pago se hace todo junto.','You will fill in the details of everyone from your brand coming to the event. Each person gets their own code and T-shirt. Payment is made all together.','Preencherás os dados de todas as pessoas da tua marca que venham ao encontro. Cada uma receberá o seu código e t-shirt. O pagamento é feito todo junto.'],
['Forma de pago','Payment method','Forma de pagamento'],
['Tarjeta (pago online)','Card (online payment)','Cartão (pagamento online)'],
['Transferencia bancaria','Bank transfer','Transferência bancária'],
['Efectivo al llegar al encuentro','Cash on arrival at the event','Dinheiro à chegada ao encontro'],
['Pagarás el total con tarjeta al enviar la inscripción.','You will pay the total by card when you submit.','Pagarás o total com cartão ao enviar a inscrição.'],
['Te enviaremos los datos bancarios y la referencia para que hagas una única transferencia por todo el grupo.','We will send you the bank details and reference for a single transfer for the whole group.','Enviaremos os dados bancários e a referência para fazeres uma única transferência por todo o grupo.'],
['Pagarás el total en efectivo al llegar al encuentro, en la entrega de bolsas.','You will pay the total in cash on arrival, at bag pick-up.','Pagarás o total em dinheiro à chegada, na entrega dos sacos.'],
['Vengo con acompañante (+1)','I\'m coming with a companion (+1)','Vou com acompanhante (+1)'],
['Confirmo que tengo el permiso de las demás personas para dar sus datos a la organización.','I confirm I have the other people\'s permission to give their details to the organisation.','Confirmo que tenho a autorização das outras pessoas para dar os seus dados à organização.'],
['Precio por persona (colaborador)','Price per person (partner)','Preço por pessoa (colaborador)'],
['Pagáis todos juntos. El total es el número de personas por el precio de colaborador.','You all pay together. The total is the number of people times the partner price.','Pagam todos juntos. O total é o número de pessoas vezes o preço de colaborador.'],
['La organización revisará tu solicitud. Si algo no cuadra (por ejemplo, tu marca), te pediremos que la revises y la envíes de nuevo.','The organisation will review your request. If something does not add up (for example, your brand), we will ask you to check it and send it again.','A organização analisará o teu pedido. Se algo não bater certo (por exemplo, a tua marca), pediremos que o revejas e o envies de novo.'],
['Guía de tallas','Size guide','Guia de tamanhos'],
['Medidas en centímetros, con la camiseta extendida sobre una superficie plana. Son orientativas (puede haber 1–2 cm de diferencia). Si dudas entre dos tallas, elige la mayor.','Measurements in centimetres, with the T-shirt laid flat. They are approximate (1–2 cm difference is possible). If you are between two sizes, choose the larger one.','Medidas em centímetros, com a t-shirt esticada numa superfície plana. São aproximadas (pode haver 1–2 cm de diferença). Se estiveres entre dois tamanhos, escolhe o maior.'],
['A · Ancho','A · Width','A · Largura'],
['B · Largo','B · Length','B · Comprimento'],
['de axila a axila, por debajo de las mangas.','from armpit to armpit, below the sleeves.','de axila a axila, por baixo das mangas.'],
['desde lo más alto del hombro hasta el bajo.','from the top of the shoulder to the hem.','desde o ponto mais alto do ombro até à bainha.'],
['Salir','Log out','Sair'],
['Inscripción','Registration','Inscrição'],
['Pirineos Canyon 2027 · 11–13 de junio · Boltaña. Rellena tus datos para reservar tu plaza. Cuando la organización confirme tu pago te enviaremos un correo para entrar a tu área privada.','Pirineos Canyon 2027 · 11–13 June · Boltaña. Fill in your details to book your place. Once the organisation confirms your payment we will email you access to your private area.','Pirineos Canyon 2027 · 11–13 de junho · Boltaña. Preenche os teus dados para reservares o teu lugar. Quando a organização confirmar o teu pagamento, enviaremos um e-mail para acederes à tua área privada.'],
['Nombre','First name','Nome'],
['Apellidos','Surname','Apelidos'],
['DNI / NIE','ID card / NIE','DNI / NIE'],
['Contacto de emergencia','Emergency contact','Contacto de emergência'],
['Teléfono','Phone','Telefone'],
['Móvil','Mobile','Telemóvel'],
['Correo electrónico','Email','E-mail'],
['Corte de camiseta','T-shirt cut','Corte da t-shirt'],
['Hombre','Men','Homem'],['Mujer','Women','Mulher'],
['Talla','Size','Tamanho'],
['Menú de la cena','Dinner menu','Menu do jantar'],
['No vegetariano','Non-vegetarian','Não vegetariano'],['Vegetariano','Vegetarian','Vegetariano'],
['Selecciona una opción','Select an option','Seleciona uma opção'],
['Opcional · Ej.: frutos secos','Optional · E.g. nuts','Opcional · Ex.: frutos secos'],
['Indica a una persona que podamos avisar en caso de emergencia durante el evento.','Give us a person we can contact in an emergency during the event.','Indica uma pessoa que possamos contactar em caso de emergência durante o evento.'],
['La talla y el menú no se podrán cambiar después de inscribirte.','Size and menu cannot be changed after you register.','O tamanho e o menu não podem ser alterados depois da inscrição.'],
['Alergias o intolerancias','Allergies or intolerances','Alergias ou intolerâncias'],
['Ej.: frutos secos (o «ninguna»)','E.g. nuts (or “none”)','Ex.: frutos secos (ou «nenhuma»)'],
['Alergias o intolerancias (opcional)','Allergies or intolerances (optional)','Alergias ou intolerâncias (opcional)'],
['Necesito menú sin gluten','I need a gluten-free menu','Preciso de menu sem glúten'],
['sin gluten','gluten-free','sem glúten'],
['Precio de inscripción','Registration price','Preço da inscrição'],
['Por definir','To be set','A definir'],
['Indica a una persona que podamos avisar en caso de emergencia durante el evento. La talla y el menú no se podrán cambiar después de inscribirte.','Give us a person we can contact in an emergency during the event. Size and menu cannot be changed after you register.','Indica uma pessoa que possamos contactar em caso de emergência durante o evento. O tamanho e o menu não podem ser alterados depois da inscrição.'],
['Inscribirme','Register','Inscrever-me'],
['tu@correo.com','you@email.com','tu@email.com'],
['Ej.: frutos secos','E.g. nuts','Ex.: frutos secos'],
['Primer correo, cuando se acepta el pago:','First email, when the payment is accepted:','Primeiro e-mail, quando o pagamento é aceite:'],
['De:','From:','De:'],['Asunto:','Subject:','Assunto:'],
['Inscripción aceptada','Registration accepted','Inscrição aceite'],
['Hemos recibido tu pago y tu inscripción a Pirineos Canyon 2027 está aceptada. Ya tienes acceso a tu área privada, con el programa, los barrancos y el mapa de Boltaña.','We have received your payment and your registration for Pirineos Canyon 2027 is accepted. You now have access to your private area, with the schedule, the canyons and the map of Boltaña.','Recebemos o teu pagamento e a tua inscrição no Pirineos Canyon 2027 está aceite. Já tens acesso à tua área privada, com o programa, os canyons e o mapa de Boltaña.'],
['Entra con este mismo correo. No necesitas contraseña.','Log in with this same email. You do not need a password.','Entra com este mesmo e-mail. Não precisas de palavra-passe.'],
['Iniciar sesión','Log in','Iniciar sessão'],
['Entrar','Enter','Entrar'],
['Revisa tu correo','Check your email','Verifica o teu e-mail'],
['Te hemos enviado un enlace de acceso a','We have sent an access link to','Enviámos uma ligação de acesso para'],
['. Ábrelo desde este mismo dispositivo.','. Open it on this same device.','. Abre-a neste mesmo dispositivo.'],
['¿No llega? Mira en spam. El enlace caduca en 1 hora.','Not arriving? Check your spam folder. The link expires in 1 hour.','Não chega? Vê o spam. A ligação expira numa hora.'],
['Usar otro correo','Use another email','Usar outro e-mail'],
['Segundo correo, tras pedir el acceso:','Second email, after requesting access:','Segundo e-mail, depois de pedires o acesso:'],
['Tu enlace de acceso','Your access link','A tua ligação de acesso'],
['Pulsa el botón para entrar a tu área privada.','Press the button to enter your private area.','Carrega no botão para entrares na tua área privada.'],
['El enlace funciona una sola vez y caduca en 1 hora. Si no lo has pedido tú, ignora este correo.','The link works only once and expires in 1 hour. If you did not request it, ignore this email.','A ligação só funciona uma vez e expira numa hora. Se não a pediste, ignora este e-mail.'],
['Área del participante','Participant area','Área do participante'],
['Tu fin de semana','Your weekend','O teu fim de semana'],['¿A qué hora llegarás al check-in?','What time will you arrive at check-in?','A que horas chegarás ao check-in?'],['Aún no lo sé',"I don't know yet",'Ainda não sei'],['Viernes 11','Friday 11','Sexta 11'],['Sábado 12','Saturday 12','Sábado 12'],['Vie 11','Fri 11','Sex 11'],['Sáb 12','Sat 12','Sáb 12'],['8:00–13:30 y 16:00–18:30','8:00–13:30 and 16:00–18:30','8:00–13:30 e 16:00–18:30'],['Tu check-in es personal e intransferible','Your check-in is personal and non-transferable','O teu check-in é pessoal e intransmissível'],[': nadie puede recoger tu bolsa por ti. Sin check-in no puedes entrar a las actividades, a los sorteos ni a la cena.',': nobody can collect your bag for you. Without check-in you cannot access the activities, the prize draws or the dinner.',': ninguém pode levantar o teu saco por ti. Sem check-in não podes entrar nas atividades, nos sorteios nem no jantar.'],['Pabellón de Boltaña','Boltaña Sports Hall','Pavilhão de Boltaña'],['puertas 20:30–21:15','doors 20:30–21:15','portas 20:30–21:15'],['sin sitios reservados','no reserved seats','sem lugares marcados'],['Llegaré otro día / más tarde','I will arrive another day / later','Chegarei noutro dia / mais tarde'],['✓ Anotado, ¡gracias!','✓ Noted, thank you!','✓ Anotado, obrigado!'],['Es solo orientativo: nos ayuda a organizar el check-in.','This is only a guide: it helps us organise check-in.','É apenas indicativo: ajuda-nos a organizar o check-in.'],['Tus datos','Your details','Os teus dados'],['Ajustes','Settings','Definições'],['Idioma','Language','Idioma'],['Cerrar sesión','Log out','Terminar sessão'],['días','days','dias'],['Español','Spanish','Espanhol'],['Se guarda para tu usuario y se usará siempre que entres.','Saved to your account and used every time you sign in.','Fica guardado na tua conta e é usado sempre que entrares.'],['Pirineos Canyon 2027','Pirineos Canyon 2027','Pirineos Canyon 2027'],['11–13 de junio · Boltaña','11–13 June · Boltaña','11–13 de junho · Boltaña'],
['Inicio','Home','Início'],['Programa','Schedule','Programa'],['Barrancos','Canyons','Canyons'],['Mapa','Map','Mapa'],
['Tu código','Your code','O teu código'],
['Check-in','Check-in','Check-in'],
['Viernes 11','Friday 11','Sexta 11'],['Sábado 12','Saturday 12','Sábado 12'],['Domingo 13','Sunday 13','Domingo 13'],
['Palacio de Congresos de Boltaña','Boltaña Congress Hall','Palácio de Congressos de Boltaña'],
['Palacio de Congresos','Congress Hall','Palácio de Congressos'],
['Cena','Dinner','Jantar'],['Cena del sábado','Saturday dinner','Jantar de sábado'],
['Pabellón de Boltaña','Boltaña Sports Hall','Pavilhão de Boltaña'],
['Camiseta','T-shirt','T-shirt'],
['Pulsa una charla o actividad para ver el detalle y apuntarte.','Tap a talk or activity to see the details and sign up.','Toca numa palestra ou atividade para veres o detalhe e te inscreveres.'],
['Vie','Fri','Sex'],['Sáb','Sat','Sáb'],['Dom','Sun','Dom'],
['Actividad','Activity','Atividade'],['Charla','Talk','Palestra'],['Barranco','Canyon','Canyon'],
['Apuntado ✓','Signed up ✓','Inscrito ✓'],
['Sin actividades este día.','No activities this day.','Sem atividades neste dia.'],
['entradas','entry times','entradas'],
['Turnos por definir','Slots to be defined','Turnos por definir'],['Turnos por definir.','Slots to be defined.','Turnos por definir.'],
['Buscar barranco…','Search canyon…','Pesquisar canyon…'],
['Ningún barranco con ese filtro.','No canyon matches that filter.','Nenhum canyon com esse filtro.'],
['Todos','All','Todos'],
['Alojamiento','Accommodation','Alojamento'],['Comer y beber','Food & drink','Comer e beber'],['Supermercados','Supermarkets','Supermercados'],['Panaderías','Bakeries','Padarias'],['Gasolineras','Petrol stations','Postos de combustível'],['Parkings','Car parks','Estacionamentos'],['Furgos y caravanas','Vans & caravans','Autocaravanas'],['Pabellón','Sports hall','Pavilhão'],['Baños públicos','Public toilets','Casas de banho públicas'],
['Claro','Light','Claro'],['Calles','Streets','Ruas'],['Satélite','Satellite','Satélite'],['Dibujo','Drawing','Desenho'],
['Dibujo con datos © OpenStreetMap','Drawing with data © OpenStreetMap','Desenho com dados © OpenStreetMap'],
['Cómo llegar','Directions','Como chegar'],
['← Todos los barrancos','← All canyons','← Todos os canyons'],
['Descenso','Descent','Descida'],['Desnivel','Elevation drop','Desnível'],['Rápeles','Rappels','Rapéis'],['Rápel máx.','Max. rappel','Rapel máx.'],['Retorno','Return','Regresso'],
['Track en Wikiloc','Wikiloc track','Percurso no Wikiloc'],['Vídeo','Video','Vídeo'],['Reseña original','Original description','Descrição original'],
['Reseña','Description','Descrição'],['Acceso en coche','Access by car','Acesso de carro'],['Aproximación y retorno','Approach and return','Aproximação e regresso'],
['📍 Abrir parking en Google Maps','📍 Open parking in Google Maps','📍 Abrir estacionamento no Google Maps'],
['Topografía: Barranquismo.net, vía','Topography: Barranquismo.net, via','Topografia: Barranquismo.net, via'],
['Datos y texto adaptados de InfoBarrancos (docuwiki.infobarrancos.es), CC BY-SA 4.0. Topografía redibujada a partir de la original de Barranquismo.net.','Data and text adapted from InfoBarrancos (docuwiki.infobarrancos.es), CC BY-SA 4.0. Topography redrawn from the original by Barranquismo.net.','Dados e texto adaptados de InfoBarrancos (docuwiki.infobarrancos.es), CC BY-SA 4.0. Topografia redesenhada a partir da original de Barranquismo.net.'],
['Mi turno y mi grupo','My slot and group','O meu turno e grupo'],
['1. Elige tu hora de entrada. Después podrás añadir a tu grupo.','1. Choose your entry time. Then you can add your group.','1. Escolhe a tua hora de entrada. Depois poderás adicionar o teu grupo.'],
['Reservar turno','Book slot','Reservar turno'],
['Turno confirmado:','Slot confirmed:','Turno confirmado:'],
['Te hemos enviado un correo de confirmación.','We have sent you a confirmation email.','Enviámos-te um e-mail de confirmação.'],
['Tu grupo','Your group','O teu grupo'],
['+ Añadir persona','+ Add person','+ Adicionar pessoa'],
['Guardar grupo','Save group','Guardar grupo'],
['Quitar mi turno','Cancel my slot','Cancelar o meu turno'],
['Los turnos se abren tras el check-in.','Slots open after check-in.','Os turnos abrem depois do check-in.'],
['Elige primero un turno.','Choose a slot first.','Escolhe primeiro um turno.'],
['Los códigos tienen 3 cifras, por ejemplo 007.','Codes have 3 digits, for example 007.','Os códigos têm 3 algarismos, por exemplo 007.'],
['Hay códigos repetidos.','There are repeated codes.','Há códigos repetidos.'],
['Completa','Full','Completo'],['Apuntarme','Sign me up','Inscrever-me'],['Quitarme','Remove me','Remover-me'],['Cerrar','Close','Fechar'],
['Ya no estás apuntado','You are no longer signed up','Já não estás inscrito'],
['Grupo quitado','Group removed','Grupo removido'],
['Grupo guardado ✓','Group saved ✓','Grupo guardado ✓'],
['Turno reservado. Te hemos enviado un correo de confirmación','Slot booked. We have sent you a confirmation email','Turno reservado. Enviámos-te um e-mail de confirmação'],
,
['Añadir a mi calendario','Add to my calendar','Adicionar ao meu calendário'],
['No tienes nada apuntado todavía','You have nothing signed up yet','Ainda não tens nada inscrito'],
['Inscripción recibida','Registration received','Inscrição recebida'],
['Hemos recibido tu inscripción a Pirineos Canyon 2027. Tu plaza queda reservada cuando la organización confirme tu pago.','We have received your registration for Pirineos Canyon 2027. Your place is reserved once the organisers confirm your payment.','Recebemos a tua inscrição no Pirineos Canyon 2027. A tua vaga fica reservada quando a organização confirmar o teu pagamento.'],
['Te avisaremos por correo a','We will email you at','Avisamos-te por e-mail para'],
['. Hasta entonces no podrás entrar al área privada.','. Until then you will not be able to enter the private area.','. Até lá não poderás entrar na área privada.'],
['¿Dudas con el pago? Escribe a la organización.','Questions about the payment? Write to the organisers.','Dúvidas sobre o pagamento? Escreve à organização.'],
['Simular: la organización acepta mi pago','Simulate: the organisers accept my payment','Simular: a organização aceita o meu pagamento'],
['Todavía no puedes entrar','You cannot enter yet','Ainda não podes entrar'],
['No encontramos una inscripción aceptada con este correo. Puede que tu pago aún no esté confirmado o que te hayas inscrito con otro correo.','We could not find an accepted registration with this email. Your payment may not be confirmed yet, or you may have registered with a different email.','Não encontrámos uma inscrição aceite com este e-mail. Pode ser que o teu pagamento ainda não esteja confirmado ou que te tenhas inscrito com outro e-mail.'],
['Si crees que es un error, escribe a la organización.','If you think this is a mistake, write to the organisers.','Se achas que é um erro, escreve à organização.'],
['Probar con otro correo','Try another email','Tentar com outro e-mail'],
['Enlace caducado','Link expired','Ligação expirada'],
['Este enlace ya se ha usado o ha caducado. Los enlaces funcionan una sola vez y duran 1 hora.','This link has already been used or has expired. Links work only once and last 1 hour.','Esta ligação já foi usada ou expirou. As ligações funcionam uma só vez e duram 1 hora.'],
['Pedir un enlace nuevo','Request a new link','Pedir uma nova ligação'],
['Tu sesión ha expirado','Your session has expired','A tua sessão expirou'],
['Por seguridad hemos cerrado tu sesión. Vuelve a entrar con tu correo.','For security we have closed your session. Sign in again with your email.','Por segurança terminámos a tua sessão. Volta a entrar com o teu e-mail.'],
['Ver mi pase sin conexión','View my pass offline','Ver o meu passe sem ligação'],
['Comprobando conexión…','Checking connection…','A verificar a ligação…'],
['Este pase se guarda en tu móvil y funciona sin cobertura. Enséñalo en el check-in, en las actividades y en la cena.','This pass is saved on your phone and works without coverage. Show it at check-in, at activities and at dinner.','Este passe fica guardado no teu telemóvel e funciona sem cobertura. Mostra-o no check-in, nas atividades e no jantar.'],
['Con conexión · pase guardado','Online · pass saved','Com ligação · passe guardado'],
['Sin conexión · pase guardado','Offline · pass saved','Sem ligação · passe guardado'],
['Volver a mi área privada','Back to my private area','Voltar à minha área privada'],
['Calendario descargado','Calendar downloaded','Calendário descarregado'],
['Aviso de la organización · ejemplo','Notice from the organisers · example','Aviso da organização · exemplo'],['Cambio de hora en la charla del sábado','Time change for Saturday\'s talk','Mudança de hora na palestra de sábado'],['Así verás los avisos que publique la organización.','This is how you will see notices published by the organisers.','É assim que verás os avisos publicados pela organização.']
];
var IDX={};D.forEach(function(r){IDX[r[0]]={en:r[1],pt:r[2]}});

/* con variables: [regex, en, pt] */
var R=[
[/^(🆘 )?Habéis pedido ayuda a las (\d+:\d+)$/,'$1You asked for help at $2','$1Pediram ajuda às $2'],
[/^Retraso avisado a las (\d+:\d+)$/,'Delay reported at $1','Atraso comunicado às $1'],
[/^Acabamos de enviarte un enlace\. Espera (\d+) segundos para pedir otro\.$/,'We have just sent you a link. Wait $1 seconds to ask for another.','Acabámos de te enviar um link. Espera $1 segundos para pedir outro.'],
[/^(\d+) invitaciones enviadas ✓$/,'$1 invitations sent ✓','$1 convites enviados ✓'],
[/^Invitación enviada a (.+) ✓$/,'Invitation sent to $1 ✓','Convite enviado a $1 ✓'],
[/^El código (.+) no es válido o no ha hecho el check-in$/,'Code $1 is not valid or has not checked in','O código $1 não é válido ou não fez o check-in'],
[/^El código (.+) ya está apuntado a este barranco$/,'Code $1 is already signed up for this canyon','O código $1 já está inscrito neste canyon'],
[/^El código (.+) ya tiene otra actividad a esa hora$/,'Code $1 already has another activity at that time','O código $1 já tem outra atividade a essa hora'],
[/^El código (.+) ya tiene una invitación pendiente$/,'Code $1 already has a pending invitation','O código $1 já tem um convite pendente'],

[/^puedes apuntar a (\d+) personas? más contigo \(turno de (\d+) plazas, (\d+) ocupadas? por otros grupos\)$/,'you can add up to $1 more (slot of $2 places, $3 taken by other groups)','podes acrescentar até $1 (turno de $2 lugares, $3 ocupados por outros grupos)'],
[/^Código persona (\d+)$/,'Code of person $1','Código da pessoa $1'],
[/^(.+) ya está apuntado\/a a «(.+)» en ese horario$/,'$1 is already signed up for “$2” at that time','$1 já está inscrito/a em «$2» a essa hora'],
[/^(.+) ya está apuntado\/a a «(.+)» en ese horario y no se le puede añadir\.$/,'$1 is already signed up for “$2” at that time and cannot be added.','$1 já está inscrito/a em «$2» a essa hora e não pode ser acrescentado/a.'],
[/^El código (\d+) eres tú\.$/,'Code $1 is you.','O código $1 és tu.'],
[/^El código (.+) no existe\.$/,'Code $1 does not exist.','O código $1 não existe.'],
[/^Invitación enviada por correo a (.+) ✓$/,'Invitation emailed to $1 ✓','Convite enviado por e-mail a $1 ✓'],
[/^Llegas (.+) ✓$/,'You arrive $1 ✓','Chegas $1 ✓'],
[/^✓ Has aceptado la invitación de (.+)\. Ya sale en tu Programa\.$/,"✓ You have accepted the invitation from $1. It is now in your Schedule.","✓ Aceitaste o convite de $1. Já aparece no teu Programa."],
[/^Has rechazado la invitación de (.+)\. Se ha liberado la plaza\.$/,"You have declined the invitation from $1. The place has been released.","Recusaste o convite de $1. O lugar foi libertado."],
[/^caduca en (\d+) min$/,'expires in $1 min','expira em $1 min'],
[/^La invitación de (.+) ha caducado$/,'The invitation from $1 has expired','O convite de $1 expirou'],
[/^Ya hay una inscripción con este correo: (.+)$/,'There is already a registration with this email: $1','Já existe uma inscrição com este e-mail: $1'],
[/^Cada persona necesita un correo distinto\. Este está repetido: (.+)$/,'Each person needs a different email. This one is repeated: $1','Cada pessoa precisa de um e-mail diferente. Este está repetido: $1'],
[/^Hola, (.+)$/,'Hi, $1','Olá, $1'],
[/^(Hombre|Mujer) · talla (\S+)$/,function(m,l){return[T1(m[1]),'size '+m[2]]},null],
[/^Alergias: (.+)$/,'Allergies: $1','Alergias: $1'],
[/^quedan (\d+) de (\d+)$/,'$1 of $2 left','restam $1 de $2'],
[/^Quedan (\d+) de (\d+) plazas$/,'$1 of $2 places left','Restam $1 de $2 lugares'],
[/^(\d+) rápeles$/,'$1 rappels','$1 rapéis'],
[/^(\d+) m del Palacio(\s*·)?$/,'$1 m from the Congress Hall$2','$1 m do Palácio de Congressos$2'],
[/^([\d.,]+ km) del Palacio(\s*·)?$/,'$1 from the Congress Hall$2','$1 do Palácio de Congressos$2'],
[/^(Vie|Sáb|Dom) (\d{2}:\d{2}–\d{2}:\d{2})$/,function(m){return[DAYAB[m[1]][LANG]+' '+m[2]]},null],
[/^(Vie|Sáb|Dom) (\d+)$/,function(m){return[DAYAB[m[1]][LANG]+' '+m[2]]},null],
[/^(viernes|sábado|domingo),? (\d+)$/i,function(m){var k=m[1].toLowerCase();return[DAYLONG[k][LANG]+' '+m[2]]},null],
[/^caben (\d+) personas contigo$/,'room for $1 people including you','cabem $1 pessoas contigo'],
[/^Código de la persona (\d+)$/,'Code of person $1','Código da pessoa $1'],
[/^(\d+) de (\d+)$/,'$1 of $2','$1 de $2'],
[/^No puedes reservar este turno porque coincide con «(.+)», a la que ya estás apuntado\. Para apuntarte a este, bórrate antes de la otra\.$/,'You cannot book this slot because it overlaps with “$1”, which you are already signed up for. To join this one, remove yourself from the other first.','Não podes reservar este turno porque coincide com «$1», em que já estás inscrito. Para te inscreveres neste, remove-te primeiro do outro.'],
[/^No puedes apuntarte a «(.+)» porque coincide con «(.+)», a la que ya estás apuntado\. Para apuntarte a esta, bórrate antes de la otra\.$/,'You cannot sign up for “$1” because it overlaps with “$2”, which you are already signed up for. To join this one, remove yourself from the other first.','Não podes inscrever-te em «$1» porque coincide com «$2», em que já estás inscrito. Para te inscreveres nesta, remove-te primeiro da outra.'],
[/^Inscripción aceptada · (.+)$/,'Registration accepted · $1','Inscrição aceite · $1']
];
var DAYAB={'Vie':{es:'Vie',en:'Fri',pt:'Sex'},'Sáb':{es:'Sáb',en:'Sat',pt:'Sáb'},'Dom':{es:'Dom',en:'Sun',pt:'Dom'}};
var DAYLONG={'viernes':{es:'viernes',en:'Friday',pt:'sexta-feira'},'sábado':{es:'sábado',en:'Saturday',pt:'sábado'},'domingo':{es:'domingo',en:'Sunday',pt:'domingo'}};
function T1(w){var r=IDX[w];return r?r[LANG]:w}

function trCore(c){
  var e=IDX[c];if(e)return e[LANG];
  for(var i=0;i<R.length;i++){var m=c.match(R[i][0]);if(m){
    var o=R[i][LANG==='en'?1:2];
    if(typeof R[i][1]==='function'){var a=R[i][1](m);if(a.length===2)return a[0]+' · '+a[1];return a[0]}
    return c.replace(R[i][0],o)}}
  return c}
function tr(str){
  if(LANG==='es')return str;
  var lead=str.match(/^\s*/)[0],trail=str.match(/\s*$/)[0],core=str.trim();
  if(!core)return str;
  var pre='',mm=core.match(/^([^\p{L}\d«“(]+)(.*)$/u);
  var whole=trCore(core);if(whole!==core)return lead+whole+trail;
  if(mm&&mm[2]){var w2=trCore(mm[2]);if(w2!==mm[2])return lead+mm[1]+w2+trail}
  if(core.indexOf(' · ')>=0){
    var parts=core.split(' · ').map(function(p){var m2=p.match(/^([^\p{L}\d«“(]+)(.*)$/u);var x=trCore(p);if(x!==p)return x;if(m2&&m2[2]){var y=trCore(m2[2]);if(y!==m2[2])return m2[1]+y}return p});
    return lead+parts.join(' · ')+trail}
  return str}

/* aplicar al DOM */
var ORIG=new WeakMap(),LASTV=new WeakMap(),AT=['placeholder','aria-label','title','alt'],busy=false,mo=null,tm=null;
function roots(){var r=[];['.phone','#dlg','#toast'].forEach(function(s){var e=document.querySelector(s);if(e)r.push(e)});return r}
function node(n){
  var cur=n.nodeValue,o=ORIG.get(n);
  if(o===undefined||LASTV.get(n)!==cur){o=cur;ORIG.set(n,o)}
  var v=tr(o);if(v!==cur)n.nodeValue=v;LASTV.set(n,v)}
function attrs(el){
  AT.forEach(function(a){if(!el.hasAttribute||!el.hasAttribute(a))return;
    var st=ORIG.get(el)||{};var cur=el.getAttribute(a),s=st[a];
    if(!s||s.last!==cur){s={o:cur,last:cur};st[a]=s;ORIG.set(el,st)}
    var v=tr(s.o);if(v!==cur)el.setAttribute(a,v);s.last=v})}
function apply(){
  busy=true;if(mo)mo.disconnect();
  try{roots().forEach(function(r){
    var w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),n,list=[];
    while(n=w.nextNode()){var p=n.parentElement;if(p&&p.tagName!=='SCRIPT'&&p.tagName!=='STYLE'&&!p.closest('.pcm-map,.leaflet-container'))list.push(n)}
    list.forEach(node);
    r.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(attrs);
    sel(r)})}
  finally{busy=false;observe()}}
function observe(){if(!mo)mo=new MutationObserver(function(){if(busy)return;clearTimeout(tm);tm=setTimeout(apply,30)});
  roots().forEach(function(r){mo.observe(r,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT})})}

/* selector de idioma */
var css=document.createElement('style');
css.textContent='.lng{display:inline-flex;gap:3px;margin-left:auto;margin-right:8px;align-items:center}.lng button{background:none!important;border:1px solid #666!important;color:#fff!important;border-radius:6px!important;padding:2px 7px!important;font:600 11px/1.4 inherit!important;cursor:pointer}.lng button.on{background:#fff!important;color:#111!important;border-color:#fff!important}.sfoot .lng{margin:0 0 8px}';
document.head.appendChild(css);
function sel(r){
  var hosts=[].slice.call(r.querySelectorAll('header'));
  hosts.forEach(function(h){if(h.querySelector('.lng'))return;
    var d=document.createElement('span');d.className='lng';d.setAttribute('role','group');d.setAttribute('aria-label','Idioma');
    d.innerHTML=LANGS.map(function(l){return '<button type="button" data-lng="'+l+'"'+(l===LANG?' class="on"':'')+'>'+l.toUpperCase()+'</button>'}).join('');
    var first=h.classList.contains('sfoot')?h.firstChild:h.querySelector('button');
    h.insertBefore(d,first||null)})}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-lng]');if(!b)return;
  LANG=b.dataset.lng;try{localStorage.setItem('pcLang',LANG)}catch(x){}
  document.documentElement.lang=LANG;
  document.querySelectorAll('[data-lng]').forEach(function(x){x.classList.toggle('on',x.dataset.lng===LANG)});
  apply()});
window.pcLang={get:function(){return LANG},t:tr,apply:apply};
document.documentElement.lang=LANG;
if(document.readyState!=='loading')apply();else document.addEventListener('DOMContentLoaded',apply);
setTimeout(apply,400);
})();
