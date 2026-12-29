OV={
'Elevação lateral deitado de lado':(['Corpo parado de lado.','Braço quase esticado, subindo em arco até apontar para o teto.','Desça bem devagar: embaixo é a parte mais difícil.'],['Girar o tronco para trás.','Subir com impulso.']),
'Elevação lateral unilateral no banco inclinado':(['Corpo de lado, firme no banco.','Braço quase esticado, subindo em arco.','Desça bem devagar: embaixo é a parte mais difícil.'],['Girar o tronco para trás.','Subir com impulso.']),
'Elevação lateral sentado com braços dobrados':(['Cotovelos dobrados a 90 graus, sempre no mesmo ângulo.','Suba puxando pelos cotovelos, até a altura dos ombros.','Sente reto, com os pés firmes no chão.'],['Subir as mãos mais que os cotovelos.','Encolher os ombros.']),
'Elevação frontal com anilha':(['Segure a anilha pelos lados.','Suba até a altura dos olhos, com os braços quase esticados.','Desça devagar.'],['Balançar o corpo para subir.','Encolher os ombros.']),
'Abdominal na máquina com apoio no peito':(['Peito firme no apoio.','Enrole o tronco para a frente soltando o ar.','Volte devagar, sem bater o peso.'],['Empurrar com os braços.','Dobrar só o quadril.']),
'Abdominal sentado com elevação de pernas na máquina':(['Aproxime o peito dos joelhos ao mesmo tempo.','Enrole o tronco soltando o ar.','Volte devagar, sem bater o peso.'],['Empurrar com os braços.','Usar carga demais e puxar só com as pernas.']),
'Tríceps francês ajoelhado na polia':(['Joelhos firmes no chão e barriga apertada.','Cotovelos parados, perto da cabeça.','Estique até o fim e volte devagar.'],['Abrir os cotovelos.','Arquear a lombar.']),
'Supino em pé na máquina':(['Pés firmes e barriga apertada.','Empurre até quase esticar os braços.','Pegadas na altura do meio do peito.'],['Jogar o corpo para a frente.','Travar os cotovelos com força.']),
'Rosca Scott na bola suíça':(['Peito e braços bem apoiados na bola.','Desça até quase esticar o cotovelo.','Bola parada durante toda a série.'],['Tirar os braços da bola para subir.','Soltar o peso no fim da descida.']),
'Rosca deitado na polia':(['Costas no chão e cotovelos ao lado do corpo.','Dobre só os cotovelos, até perto dos ombros.','Volte devagar até quase esticar.'],['Levantar os cotovelos.','Tirar os ombros do chão.']),
'Rosca deitado na polia pegada fechada':(['Mãos próximas e punhos retos.','Cotovelos parados ao lado do corpo.','Volte devagar até quase esticar.'],['Levantar os cotovelos.','Tirar os ombros do chão.']),
'Levantamento terra unilateral com barra':(['Joelho de apoio levemente dobrado.','A perna de trás sobe junto com a descida do tronco.','Quadril nivelado, sem abrir para o lado.'],['Arredondar as costas.','Girar o quadril.']),
'Leg press no Smith':(['Lombar e quadril colados no chão.','Meio dos pés na barra.','Desça até uns 90 graus no joelho, com as travas ajustadas.'],['Tirar o quadril do chão.','Fazer sem as travas de segurança.']),
'Good morning com pernas esticadas':(['Joelhos quase esticados e parados.','Leve o quadril para trás, com as costas retas.','Desça só até o posterior alongar.'],['Arredondar as costas.','Usar carga alta.']),
'Rotação ajoelhado na máquina':(['Joelhos firmes e quadril parado.','Gire o tronco com o abdômen, devagar.','Volte segurando o peso.'],['Empurrar com os braços.','Girar rápido, com embalo.']),
'Elevação de pernas com empurrão do parceiro':(['Segure firme no parceiro ou no apoio.','Não deixe as pernas encostarem no chão depois do empurrão.','Lombar encostada no chão.'],['Arquear a lombar na descida.','Pedir um empurrão forte demais.']),
'Supino inclinado na bola suíça':(['Costas na bola, inclinadas uns 30 a 45 graus.','Desça os halteres ao lado da parte de cima do peito.','Pés firmes para a bola não rolar.'],['Deixar o quadril escorregar.','Bater os halteres no alto.']),
'Abdominal na bola com peso acima da cabeça':(['Peso sempre apontado para o teto.','Lombar apoiada na bola e pés afastados.','Comece com pouco peso.'],['Deixar o peso ir para a frente.','Rolar a bola.']),
}
for k in ['Supino inclinado unilateral na bola suíça','Supino inclinado martelo na bola suíça','Supino inclinado unilateral martelo na bola suíça','Supino inclinado unilateral na polia na bola']:
    OV[k]=(['Costas na bola, inclinadas uns 30 a 45 graus.','Desça até a mão ficar ao lado do peito.','Pés firmes para a bola não rolar.'],['Deixar o quadril escorregar.','Dobrar o punho para trás.'])

OV.update({
'Otis up (abdominal com anilha)':(['Comece com a anilha no peito e estique os braços enquanto sobe.','No alto, anilha em cima da cabeça.','Comece com pouco peso.'],['Deixar o peso ir para a frente.','Subir com embalo.']),
'Encolhimento na máquina sem pegada':(['Encaixe os ombros nos apoios e relaxe os braços.','Suba os ombros reto, na direção das orelhas.','Segure um segundo no alto e desça devagar.'],['Girar os ombros.','Dobrar os joelhos para ajudar.']),
'Pullover com halter':(['Cotovelos um pouco dobrados, sempre no mesmo ângulo.','Leve o peso para trás até sentir as costas e o peito alongarem.','Costelas para baixo e barriga firme.'],['Arquear a lombar para descer mais.','Abrir e fechar os cotovelos.']),
'Rosca no Smith':(['A barra sobe reta: deixe os cotovelos irem um pouco para trás.','Punhos retos e ombros parados.','Destrave antes e trave a barra ao terminar.'],['Balançar o tronco para subir.','Encolher os ombros.']),
'Supino com pegada bem fechada':(['Mãos bem próximas, sem forçar os punhos.','Cotovelos perto do corpo na descida.','Estique os braços até o fim para usar o tríceps.'],['Abrir os cotovelos.','Continuar se o punho doer.']),
'Supino fechado com halteres':(['Halteres encostados um no outro o tempo todo.','Cotovelos perto do corpo na descida.','Estique os braços até o fim para usar o tríceps.'],['Separar os halteres.','Bater os pesos no peito.']),
'Supino reto pegada aberta':(['Mãos bem mais abertas que os ombros, com os punhos retos.','Cotovelos a uns 60 ou 70 graus do corpo.','Desça devagar até o meio do peito.'],['Quicar a barra no peito.','Abrir os cotovelos na linha dos ombros.']),
'Supino pegada aberta no Smith':(['Mãos bem mais abertas que os ombros, com os punhos retos.','Cotovelos a uns 60 ou 70 graus do corpo.','Destrave antes e trave a barra ao terminar.'],['Quicar a barra no peito.','Abrir os cotovelos na linha dos ombros.']),
'Desenvolvimento Scott com halteres':(['Cotovelos abertos e altos o tempo todo.','Suba levando os halteres um pouco para dentro, sem esticar tudo.','Barriga e glúteo apertados.'],['Deixar os cotovelos caírem para a frente.','Arquear a lombar.']),
'Elevação posterior com barra':(['Barra atrás do corpo, rente às coxas.','Leve os cotovelos para trás e para cima.','Tronco reto e parado.'],['Inclinar o tronco para a frente.','Encolher os ombros.']),
'Abdominal completo com braços esticados':(['Pernas esticadas e calcanhares no chão.','Suba enrolando a coluna, soltando o ar.','Desça devagar, uma vértebra de cada vez.'],['Jogar os braços para ganhar embalo.','Cair para trás na descida.']),
'Abdominal com anilha':(['Anilha apontada para o teto, com os braços esticados.','Tire só os ombros do chão.','Pernas para cima e paradas.'],['Balançar as pernas.','Subir com embalo.']),
'Elevação de pernas alternada sentado com barra':(['Tronco inclinado para trás e parado.','Braços esticados, com a barra em cima da cabeça.','Suba uma perna esticada de cada vez, sem encostar os pés no chão.'],['Curvar as costas.','Usar barra pesada.']),
'Toque nos pés de um lado para o outro':(['Ombros fora do chão.','Incline o tronco de lado para alcançar o pé.','Movimento curto e lento.'],['Balançar o corpo.','Puxar o pescoço.']),
'Rosca de punho na polia':(['Cotovelos colados ao corpo, a 90 graus.','Só os punhos se mexem.','Segure um segundo no alto e desça devagar.'],['Ajudar com os cotovelos.','Fazer rápido.']),
'Rosca de punho invertida na polia':(['Cotovelos colados ao corpo, a 90 graus.','Suba o dorso da mão só com o punho.','Use pouca carga.'],['Ajudar com os cotovelos.','Fazer rápido.']),
'Rosca de dedos com barra':(['Braços esticados e parados na frente das coxas.','Deixe a barra rolar até a ponta dos dedos.','Feche a mão com força e segure um segundo.'],['Abrir rápido e perder a barra.','Dobrar os cotovelos.']),
'Pronação deitado com halter':(['Cotovelo a 90 graus, apoiado no corpo.','Gire só o antebraço, devagar.','Segure na ponta do halter para ficar mais difícil.'],['Afastar o cotovelo do corpo.','Girar rápido.']),
'Mergulho apoiado nos cotovelos':(['Empurre com as duas mãos ao mesmo tempo.','Peito aberto e ombros longe das orelhas.','Desça devagar até os antebraços.'],['Cair nos cotovelos na descida.','Dar impulso com o quadril.']),
'Mergulho invertido':(['Barra atrás do corpo, perto do quadril.','Cotovelos apontados para trás.','Desça até uns 90 graus no cotovelo.'],['Descer demais e forçar o ombro.','Balançar as pernas.']),
'Tríceps inclinado no Smith':(['Cotovelos na largura dos ombros, sem abrir.','Desça a barra atrás da cabeça até sentir alongar.','Destrave antes e trave a barra ao terminar.'],['Abrir os cotovelos.','Tirar as costas do banco.']),
})
OV['Supinação deitado com halter']=OV['Pronação deitado com halter']
OV['Flexão até os antebraços']=(['Corpo reto e barriga firme.','Desça com os dois braços ao mesmo tempo, sem cair.','Empurre até esticar os braços.'],['Levantar o quadril.','Deixar a lombar afundar.'])
OV['Alongamento de peitoral sentado na bola com parceiro']=(['Braços abertos na altura dos ombros, relaxados.','O parceiro puxa devagar e para quando você avisar.','Sente reto, com os pés firmes no chão.'],['Fazer força contra o parceiro.','Arquear a lombar.'])
