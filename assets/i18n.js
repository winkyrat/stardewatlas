/* Traducciones de la interfaz: español, inglés, italiano, francés y alemán.
   Cada entrada es [es, en, it, fr, de]. Los textos dinámicos usan {marcadores}. */
const I18N = (() => {
  const LANGS = ['es', 'en', 'it', 'fr', 'de'];
  const LANG_NAMES = { es: 'Español', en: 'English', it: 'Italiano', fr: 'Français', de: 'Deutsch' };
  const LOCALES = { es: 'es-ES', en: 'en-US', it: 'it-IT', fr: 'fr-FR', de: 'de-DE' };
  const FLAGS = { es: '🇪🇸', en: '🇬🇧', it: '🇮🇹', fr: '🇫🇷', de: '🇩🇪' };

  const DICT = {
    /* ---------- cabecera ---------- */
    brand: ['cuaderno de campo · stardew valley 1.6', 'field notebook · stardew valley 1.6', 'quaderno di campo · stardew valley 1.6', 'carnet de terrain · stardew valley 1.6', 'Feldnotizbuch · Stardew Valley 1.6'],
    kicker: ['datos de la wiki, recontra revisados', 'wiki data, double-checked', 'dati della wiki, ricontrollati', 'données du wiki, revérifiées', 'Wiki-Daten, doppelt geprüft'],
    'hero.title': ['¿Qué siembro <em>hoy</em>?', 'What do I plant <em>today</em>?', 'Cosa pianto <em>oggi</em>?', 'Que planter <em>aujourd’hui</em> ?', 'Was pflanze ich <em>heute</em>?'],
    'hero.dek': [
      'Una parcela, un día, dos obsesiones: <b>oro</b> y <b>XP</b>. Elegí la estación, el día y si vendés crudo, en <b>barril</b> o en <b>encurtidora</b>; acá están las cuentas, el calendario y la parcela óptima. Sin caja negra.',
      'One plot, one day, two obsessions: <b>gold</b> and <b>XP</b>. Pick the season, the day and whether you sell raw, in a <b>keg</b> or in a <b>preserves jar</b>; here are the maths, the calendar and the optimal plot. No black box.',
      'Un appezzamento, un giorno, due ossessioni: <b>oro</b> e <b>XP</b>. Scegli la stagione, il giorno e se vendere crudo, in <b>barile</b> o nel <b>vaso da conserve</b>; qui ci sono i conti, il calendario e l’appezzamento ottimale. Nessuna scatola nera.',
      'Une parcelle, un jour, deux obsessions : <b>or</b> et <b>XP</b>. Choisissez la saison, le jour et si vous vendez brut, en <b>fût</b> ou en <b>conserveuse</b> ; voici les calculs, le calendrier et la parcelle optimale. Sans boîte noire.',
      'Ein Feld, ein Tag, zwei Obsessionen: <b>Gold</b> und <b>XP</b>. Wähle Jahreszeit, Tag und ob du roh, im <b>Fass</b> oder im <b>Einmachglas</b> verkaufst; hier sind die Rechnungen, der Kalender und das optimale Feld. Keine Blackbox.',
    ],
    'aria.season': ['Estación', 'Season', 'Stagione', 'Saison', 'Jahreszeit'],
    'aria.day': ['Día del mes', 'Day of the month', 'Giorno del mese', 'Jour du mois', 'Tag des Monats'],
    'aria.process': ['Procesado', 'Processing', 'Lavorazione', 'Transformation', 'Verarbeitung'],
    'aria.fert': ['Fertilizante', 'Fertilizer', 'Fertilizzante', 'Engrais', 'Dünger'],
    'aria.sections': ['Secciones', 'Sections', 'Sezioni', 'Sections', 'Bereiche'],
    'aria.metric': ['Métrica', 'Metric', 'Metrica', 'Métrique', 'Kennzahl'],
    'aria.plantDest': ['Destino de mi plantación', 'Destination of my planting', 'Destinazione della mia piantagione', 'Destination de ma plantation', 'Ziel meiner Pflanzung'],
    'aria.xpShortcuts': ['Atajos de XP', 'XP shortcuts', 'Scorciatoie XP', 'Raccourcis XP', 'XP-Verknüpfungen'],
    'aria.lang': ['Idioma', 'Language', 'Lingua', 'Langue', 'Sprache'],
    'label.lang': ['Idioma', 'Language', 'Lingua', 'Langue', 'Sprache'],
    'label.day': ['Día', 'Day', 'Giorno', 'Jour', 'Tag'],
    'switch.year2': ['Año 2+', 'Year 2+', 'Anno 2+', 'Année 2+', 'Jahr 2+'],
    'switch.cross': ['Cruzar estación', 'Cross seasons', 'Cambio stagione', 'Passer la saison', 'Saisonwechsel'],
    'switch.replant': ['Resiembra', 'Replant', 'Risemina', 'Replanter', 'Nachsäen'],
    'switch.limited': ['Semillas limitadas', 'Limited seeds', 'Semi limitati', 'Graines limitées', 'Begrenztes Saatgut'],
    'sell.title': ['Vender la cosecha', 'Sell the harvest', 'Vendi il raccolto', 'Vendre la récolte', 'Ernte verkaufen'],
    'proc.raw': ['Crudo', 'Raw', 'Crudo', 'Brut', 'Roh'],
    'proc.keg': ['Barril', 'Keg', 'Barile', 'Fût', 'Fass'],
    'proc.jar': ['Encurtidora', 'Preserves Jar', 'Vaso conserve', 'Conserveuse', 'Einmachglas'],
    'proc.rawTitle': ['Vender el cultivo tal cual', 'Sell the crop as it is', 'Vendi il raccolto così com’è', 'Vendre la récolte telle quelle', 'Ernte unverändert verkaufen'],
    'proc.kegTitle': ['Vino, zumo, cerveza, café o té verde', 'Wine, juice, beer, coffee or green tea', 'Vino, succo, birra, caffè o tè verde', 'Vin, jus, bière, café ou thé vert', 'Wein, Saft, Bier, Kaffee oder grüner Tee'],
    'proc.jarTitle': ['Gelatina o encurtidos', 'Jelly or pickles', 'Gelatina o sottaceti', 'Gelée ou pickles', 'Gelee oder Eingelegtes'],
    'proc.note': ['El oro y la LP cambian; la XP no.', 'Gold and LP change; XP does not.', 'Oro e LP cambiano; gli XP no.', 'L’or et la LP changent ; l’XP non.', 'Gold und LP ändern sich; XP nicht.'],
    'fert.title': ['Fertilizante', 'Fertilizer', 'Fertilizzante', 'Engrais', 'Dünger'],
    'fert.none': ['Ninguno', 'None', 'Nessuno', 'Aucun', 'Keiner'],
    'fert.basic': ['Básico', 'Basic', 'Base', 'De base', 'Basis'],
    'fert.quality': ['Calidad', 'Quality', 'Qualità', 'Qualité', 'Qualität'],
    'fert.deluxe': ['Delujo', 'Deluxe', 'Deluxe', 'De luxe', 'Deluxe'],
    'fert.noneTitle': ['Precio base, como la wiki', 'Base price, like the wiki', 'Prezzo base, come la wiki', 'Prix de base, comme le wiki', 'Grundpreis, wie im Wiki'],
    'fert.basicTitle': ['100g · más plata y oro', '100g · more silver and gold', '100g · più argento e oro', '100g · plus d’argent et d’or', '100g · mehr Silber und Gold'],
    'fert.qualityTitle': ['150g · más plata y oro', '150g · more silver and gold', '150g · più argento e oro', '150g · plus d’argent et d’or', '150g · mehr Silber und Gold'],
    'fert.deluxeTitle': ['250g · puede dar iridio', '250g · can give iridium', '250g · può dare iridio', '250g · peut donner de l’iridium', '250g · kann Iridium geben'],
    'fert.level': ['Nivel Farming', 'Farming level', 'Livello Farming', 'Niveau Farming', 'Farming-Stufe'],
    'qualityNote.initial': ['Calidad esperada; el procesado usa el precio base.', 'Expected quality; processing uses the base price.', 'Qualità attesa; la lavorazione usa il prezzo base.', 'Qualité attendue ; la transformation utilise le prix de base.', 'Erwartete Qualität; die Verarbeitung nutzt den Grundpreis.'],

    /* ---------- pestañas ---------- */
    'nav.verdict': ['Veredicto', 'Verdict', 'Verdetto', 'Verdict', 'Urteil'],
    'nav.charts': ['Cuentas', 'Maths', 'Conti', 'Calculs', 'Zahlen'],
    'nav.optimizer': ['Parcela', 'Plot', 'Appezzamento', 'Parcelle', 'Feld'],
    'nav.money': ['Con oro', 'With gold', 'Con oro', 'Avec or', 'Mit Gold'],
    'nav.planting': ['Mi plantación', 'My planting', 'La mia piantagione', 'Ma plantation', 'Meine Pflanzung'],
    'nav.xp': ['Nivel', 'Level', 'Livello', 'Niveau', 'Stufe'],
    'nav.ledger': ['Números', 'Numbers', 'Numeri', 'Chiffres', 'Zahlen'],
    'nav.notes': ['Cálculo', 'Method', 'Calcolo', 'Calcul', 'Rechnung'],
    'nav.verdictTitle': ['El veredicto de hoy', 'Today’s verdict', 'Il verdetto di oggi', 'Le verdict du jour', 'Das Urteil von heute'],
    'nav.chartsTitle': ['Las cuentas, en dibujo', 'The maths, drawn', 'I conti, disegnati', 'Les calculs, en dessin', 'Die Rechnungen, gezeichnet'],
    'nav.optimizerTitle': ['La parcela óptima', 'The optimal plot', 'L’appezzamento ottimale', 'La parcelle optimale', 'Das optimale Feld'],
    'nav.moneyTitle': ['Con tu oro', 'With your gold', 'Con il tuo oro', 'Avec votre or', 'Mit deinem Gold'],
    'nav.plantingTitle': ['Mi plantación', 'My planting', 'La mia piantagione', 'Ma plantation', 'Meine Pflanzung'],
    'nav.xpTitle': ['Rumbo a tu nivel objetivo', 'Toward your target level', 'Verso il livello obiettivo', 'Vers votre niveau cible', 'Richtung Zielstufe'],
    'nav.ledgerTitle': ['Todos los números', 'All the numbers', 'Tutti i numeri', 'Tous les chiffres', 'Alle Zahlen'],
    'nav.notesTitle': ['Cómo se calcula', 'How it is calculated', 'Come si calcola', 'Comment c’est calculé', 'So wird gerechnet'],

    /* ---------- secciones ---------- */
    'sec.verdict.title': ['El veredicto de hoy', 'Today’s verdict', 'Il verdetto di oggi', 'Le verdict du jour', 'Das Urteil von heute'],
    'sec.verdict.hint': ['clic en una tarjeta para ver su calendario', 'click a card to see its calendar', 'clicca una scheda per il calendario', 'cliquez une carte pour son calendrier', 'Karte anklicken für den Kalender'],
    'sec.charts.title': ['Las cuentas, en dibujo', 'The maths, drawn', 'I conti, disegnati', 'Les calculs, en dessin', 'Die Rechnungen, gezeichnet'],
    'sec.optimizer.title': ['La parcela óptima', 'The optimal plot', 'L’appezzamento ottimale', 'La parcelle optimale', 'Das optimale Feld'],
    'sec.optimizer.hint': ['programación lineal, con tabla simplex', 'linear programming, with simplex table', 'programmazione lineare, con tabella simplex', 'programmation linéaire, avec tableau simplex', 'lineare Programmierung, mit Simplex-Tabelle'],
    'sec.money.title': ['Con tu oro', 'With your gold', 'Con il tuo oro', 'Avec votre or', 'Mit deinem Gold'],
    'sec.money.hint': ['tu oro y tus parcelas, sin teoría', 'your gold and your plots, no theory', 'il tuo oro e i tuoi appezzamenti, senza teoria', 'votre or et vos parcelles, sans théorie', 'dein Gold und deine Felder, ohne Theorie'],
    'sec.planting.title': ['Mi plantación', 'My planting', 'La mia piantagione', 'Ma plantation', 'Meine Pflanzung'],
    'sec.planting.hint': ['oro, XP y mejor destino', 'gold, XP and best destination', 'oro, XP e destinazione migliore', 'or, XP et meilleure destination', 'Gold, XP und bestes Ziel'],
    'sec.xp.title': ['Rumbo a tu nivel objetivo', 'Toward your target level', 'Verso il livello obiettivo', 'Vers votre niveau cible', 'Richtung Zielstufe'],
    'sec.xp.hint': ['según Mi plantación · procesar no da XP', 'from My planting · processing gives no XP', 'secondo La mia piantagione · lavorare non dà XP', 'selon Ma plantation · transformer ne donne pas d’XP', 'aus Meine Pflanzung · Verarbeiten gibt keine XP'],
    'sec.ledger.title': ['Todos los números', 'All the numbers', 'Tutti i numeri', 'Tous les chiffres', 'Alle Zahlen'],
    'sec.ledger.hint': ['la letra chica, a la vista', 'the fine print, in the open', 'le note piccole, in chiaro', 'les petits caractères, à découvert', 'das Kleingedruckte, offen'],
    'sec.notes.title': ['Cómo se calcula', 'How it is calculated', 'Come si calcola', 'Comment c’est calculé', 'So wird gerechnet'],
    'sec.notes.hint': ['y qué no se calcula', 'and what is not calculated', 'e cosa non si calcola', 'et ce qui n’est pas calculé', 'und was nicht berechnet wird'],

    /* ---------- métricas y gráficos ---------- */
    'metric.seasonGold': ['Oro / temporada', 'Gold / season', 'Oro / stagione', 'Or / saison', 'Gold / Saison'],
    'metric.cycleGold': ['Oro / día', 'Gold / day', 'Oro / giorno', 'Or / jour', 'Gold / Tag'],
    'metric.seasonXp': ['XP / temporada', 'XP / season', 'XP / stagione', 'XP / saison', 'XP / Saison'],
    'metric.cycleXp': ['XP / día', 'XP / day', 'XP / giorno', 'XP / jour', 'XP / Tag'],
    'charts.rank.title': ['Ranking de la temporada', 'Season ranking', 'Classifica della stagione', 'Classement de la saison', 'Saison-Ranking'],
    'charts.rank.desc': ['Ordenado por lo que elegís arriba. Cada barra es una parcela; el color, el tipo de cultivo.', 'Sorted by what you pick above. Each bar is one plot; the colour is the crop type.', 'Ordinato per ciò che scegli sopra. Ogni barra è un appezzamento; il colore è il tipo di coltura.', 'Trié selon votre choix ci-dessus. Chaque barre est une parcelle ; la couleur, le type de culture.', 'Sortiert nach deiner Auswahl oben. Jeder Balken ist ein Feld; die Farbe ist die Anbauart.'],
    'charts.scatter.title': ['Oro contra XP', 'Gold vs XP', 'Oro contro XP', 'Or contre XP', 'Gold gegen XP'],
    'charts.scatter.desc': ['El mapa completo: arriba, más oro; a la derecha, más XP. Los puntos son parcelas plantadas hoy.', 'The full map: up is more gold; right is more XP. Dots are plots planted today.', 'La mappa completa: in alto più oro; a destra più XP. I punti sono appezzamenti piantati oggi.', 'La carte complète : en haut plus d’or ; à droite plus d’XP. Les points sont des parcelles plantées aujourd’hui.', 'Die ganze Karte: oben mehr Gold; rechts mehr XP. Punkte sind heute gepflanzte Felder.'],
    'aria.rank': ['Ranking de cultivos', 'Crop ranking', 'Classifica dei raccolti', 'Classement des cultures', 'Ernte-Ranking'],
    'aria.scatter': ['Oro contra XP por parcela', 'Gold vs XP per plot', 'Oro contro XP per appezzamento', 'Or contre XP par parcelle', 'Gold gegen XP pro Feld'],

    /* ---------- optimizador ---------- */
    'opt.title': ['Tu granja', 'Your farm', 'La tua fattoria', 'Votre ferme', 'Deine Farm'],
    'opt.land': ['Parcelas', 'Plots', 'Appezzamenti', 'Parcelles', 'Felder'],
    'opt.budget': ['Oro para semillas', 'Gold for seeds', 'Oro per semi', 'Or pour les graines', 'Gold für Saatgut'],
    'opt.note': ['La LP reparte parcelas entre cultivos. Dos restricciones, dos precios sombra: una parcela más y un oro más. El plan entero redondea y rellena.', 'The LP splits plots among crops. Two constraints, two shadow prices: one more plot and one more gold. The integer plan rounds down and fills up.', 'La LP divide gli appezzamenti tra le colture. Due vincoli, due prezzi ombra: un appezzamento in più e un oro in più. Il piano intero arrotonda e riempie.', 'La LP répartit les parcelles entre les cultures. Deux contraintes, deux prix fantômes : une parcelle de plus et un or de plus. Le plan entier arrondit et complète.', 'Die LP verteilt Felder auf Kulturen. Zwei Nebenbedingungen, zwei Schattenpreise: ein Feld mehr und ein Gold mehr. Der ganzzahlige Plan rundet ab und füllt auf.'],
    'money.title': ['Tu presupuesto', 'Your budget', 'Il tuo budget', 'Votre budget', 'Dein Budget'],
    'money.input': ['Oro para semillas + fertilizante', 'Gold for seeds + fertilizer', 'Oro per semi + fertilizzante', 'Or pour graines + engrais', 'Gold für Saatgut + Dünger'],
    'money.land': ['Parcelas que podés atender', 'Plots you can tend', 'Appezzamenti che puoi seguire', 'Parcelles que vous pouvez entretenir', 'Felder, die du schaffst'],
    'money.note': ['Tu oro compra las semillas; tus parcelas ponen el techo. El plan mezcla cultivos, respeta las dos cosas y te dice cuánto oro queda sin usar.', 'Your gold buys the seeds; your plots set the ceiling. The plan mixes crops, respects both, and tells you how much gold is left over.', 'Il tuo oro compra i semi; i tuoi appezzamenti mettono il tetto. Il piano mescola colture, rispetta entrambi e ti dice quanto oro resta.', 'Votre or achète les graines ; vos parcelles fixent le plafond. Le plan mélange les cultures, respecte les deux et indique combien d’or reste.', 'Dein Gold kauft das Saatgut, deine Felder setzen die Grenze. Der Plan mischt Kulturen, hält beides ein und sagt dir, wie viel Gold übrig bleibt.'],

    /* ---------- mi plantación ---------- */
    'plant.title': ['¿Qué plantaste?', 'What did you plant?', 'Cosa hai piantato?', 'Qu’avez-vous planté ?', 'Was hast du gepflanzt?'],
    'plant.crop': ['Cultivo', 'Crop', 'Coltura', 'Culture', 'Kultur'],
    'plant.qty': ['Cantidad de plantas', 'Number of plants', 'Numero di piante', 'Nombre de plants', 'Anzahl Pflanzen'],
    'plant.day': ['Día de siembra', 'Planting day', 'Giorno di semina', 'Jour de plantation', 'Pflanztag'],
    'plant.add': ['Añadir a mi plantación', 'Add to my planting', 'Aggiungi alla mia piantagione', 'Ajouter à ma plantation', 'Zu meiner Pflanzung hinzufügen'],
    'plant.demo': ['100 del cultivo elegido', '100 of the chosen crop', '100 della coltura scelta', '100 de la culture choisie', '100 der gewählten Kultur'],
    'plant.clear': ['Vaciar', 'Clear', 'Svuota', 'Vider', 'Leeren'],
    'plant.mode': ['Destino', 'Destination', 'Destinazione', 'Destination', 'Ziel'],
    'plant.best': ['Mejor', 'Best', 'Migliore', 'Meilleur', 'Beste'],
    'plant.bestTitle': ['Compara crudo, barril y encurtidora', 'Compares raw, keg and preserves jar', 'Confronta crudo, barile e vaso conserve', 'Compare brut, fût et conserveuse', 'Vergleicht roh, Fass und Einmachglas'],
    'plant.note': ['Compara crudo (con la calidad del fertilizante), barril y encurtidora, y marca lo más rentable para cada cultivo. Cada cultivo usa su propio día de siembra; podés cambiarlo en la tabla. No cuenta el coste ni el tiempo del equipo. La XP se gana al cosechar, no al vender.', 'Compares raw (with fertilizer quality), keg and preserves jar, and marks the most profitable option for each crop. Each crop uses its own planting day; you can change it in the table. Equipment cost and time are not counted. XP is earned on harvest, not on sale.', 'Confronta crudo (con la qualità del fertilizzante), barile e vaso conserve, e segna l’opzione più redditizia per ogni coltura. Ogni coltura usa il proprio giorno di semina; puoi cambiarlo nella tabella. Costo e tempo delle attrezzature non sono conteggiati. Gli XP si guadagnano raccogliendo, non vendendo.', 'Compare le brut (avec la qualité de l’engrais), le fût et la conserveuse, et marque l’option la plus rentable pour chaque culture. Chaque culture a son propre jour de plantation ; modifiable dans le tableau. Le coût et le temps du matériel ne comptent pas. L’XP se gagne à la récolte, pas à la vente.', 'Vergleicht roh (mit Düngerqualität), Fass und Einmachglas und markiert die profitabelste Option pro Kultur. Jede Kultur hat ihren eigenen Pflanztag; änderbar in der Tabelle. Gerätekosten und -zeit zählen nicht. XP gibt es bei der Ernte, nicht beim Verkauf.'],
    'plant.ariaCrop': ['Cultivo plantado', 'Planted crop', 'Coltura piantata', 'Culture plantée', 'Gepflanzte Kultur'],
    'plant.plantsOf': ['Plantas de {crop}', 'Plants of {crop}', 'Piante di {crop}', 'Plants de {crop}', 'Pflanzen von {crop}'],
    'plant.dayOf': ['Día de siembra de {crop}', 'Planting day of {crop}', 'Giorno di semina di {crop}', 'Jour de plantation de {crop}', 'Pflanztag von {crop}'],
    'plant.dayTitle': ['Día de siembra dentro de la estación', 'Planting day within the season', 'Giorno di semina nella stagione', 'Jour de plantation dans la saison', 'Pflanztag innerhalb der Saison'],
    'plant.remove': ['Quitar {crop}', 'Remove {crop}', 'Rimuovi {crop}', 'Retirer {crop}', '{crop} entfernen'],

    /* ---------- nivel ---------- */
    'xp.currentXp': ['Nivel actual de Farming', 'Current Farming level', 'Livello Farming attuale', 'Niveau Farming actuel', 'Aktuelle Farming-Stufe'],
    'xp.target': ['Nivel objetivo', 'Target level', 'Livello obiettivo', 'Niveau cible', 'Zielstufe'],
    'xp.captionFallback': ['La curva usa el cultivo elegido arriba y tus parcelas. El barril y la encurtidora no cambian la XP; solo el oro.', 'The curve uses the crop chosen above and your plots. Keg and preserves jar do not change XP; only gold.', 'La curva usa la coltura scelta sopra e i tuoi appezzamenti. Barile e vaso conserve non cambiano gli XP; solo l’oro.', 'La courbe utilise la culture choisie ci-dessus et vos parcelles. Le fût et la conserveuse ne changent pas l’XP ; seul l’or.', 'Die Kurve nutzt die oben gewählte Kultur und deine Felder. Fass und Einmachglas ändern die XP nicht; nur das Gold.'],
    'xp.captionPlanting': ['Cada escalón es un día de cosecha de Mi plantación, con el día de siembra de cada cultivo. El barril y la encurtidora no cambian la XP; solo el oro.', 'Each step is a harvest day from My planting, using each crop’s planting day. Keg and preserves jar do not change XP; only gold.', 'Ogni gradino è un giorno di raccolto della mia piantagione, con il giorno di semina di ogni coltura. Barile e vaso conserve non cambiano gli XP; solo l’oro.', 'Chaque marche est un jour de récolte de Ma plantation, avec le jour de plantation de chaque culture. Le fût et la conserveuse ne changent pas l’XP ; seul l’or.', 'Jede Stufe ist ein Erntetag aus Meine Pflanzung, mit dem Pflanztag jeder Kultur. Fass und Einmachglas ändern die XP nicht; nur das Gold.'],
    'xp.levelReached': ['nivel objetivo alcanzado', 'target level reached', 'livello obiettivo raggiunto', 'niveau cible atteint', 'Zielstufe erreicht'],
    'xp.currentLevel': ['nivel actual', 'current level', 'livello attuale', 'niveau actuel', 'aktuelle Stufe'],
    'xp.missingTo': ['te falta para nivel {n}', 'you need for level {n}', 'ti manca per il livello {n}', 'il vous manque pour le niveau {n}', 'fehlt dir für Stufe {n}'],
    'xp.plants': ['plantas', 'plants', 'piante', 'plants', 'Pflanzen'],
    'xp.plantingXp': ['XP de la plantación', 'XP from the planting', 'XP della piantagione', 'XP de la plantation', 'XP der Pflanzung'],
    'xp.harvests': ['cosechas', 'harvests', 'raccolti', 'récoltes', 'Ernten'],
    'xp.missingAfter': ['faltan para Nv {n}', 'left for Lv {n}', 'mancano per Liv {n}', 'restant pour Niv {n}', 'fehlen für St. {n}'],
    'xp.levelN': ['nivel {n}', 'level {n}', 'livello {n}', 'niveau {n}', 'Stufe {n}'],
    'xp.chartLevel': ['Nv {n}', 'Lv {n}', 'Liv {n}', 'Niv {n}', 'St. {n}'],
    'xp.done': ['cumplido', 'done', 'raggiunto', 'atteint', 'erledigt'],
    'xp.today': ['hoy {xp}', 'today {xp}', 'oggi {xp}', 'aujourd’hui {xp}', 'heute {xp}'],
    'xp.targetLabel': ['{xp} XP · Nv {n}', '{xp} XP · Lv {n}', '{xp} XP · Liv {n}', '{xp} XP · Niv {n}', '{xp} XP · St. {n}'],
    'xp.levelAfter': ['nivel al terminar', 'level at the end', 'livello alla fine', 'niveau à la fin', 'Stufe am Ende'],
    'xp.afterMissing': ['después de la plantación te faltan', 'after planting you still need', 'dopo la piantagione ti mancano', 'après la plantation il manque', 'nach der Pflanzung fehlen dir'],
    'xp.reachWith': ['con tu plantación llegás a Nv {n}', 'with your planting you reach Lv {n}', 'con la tua piantagione arrivi al Liv {n}', 'avec votre plantation vous atteignez le Niv {n}', 'mit deiner Pflanzung erreichst du St. {n}'],
    'xp.sourcePlanting': ['Mi plantación', 'My planting', 'La mia piantagione', 'Ma plantation', 'Meine Pflanzung'],
    'xp.chartAria': ['XP acumulada de Farming hasta el nivel {n}', 'Cumulative Farming XP up to level {n}', 'XP cumulati di Farming fino al livello {n}', 'XP cumulés de Farming jusqu’au niveau {n}', 'Kumulierte Farming-XP bis Stufe {n}'],
    'xp.chartPlantingAria': ['XP acumulada de Mi plantación hasta el nivel {n}', 'Cumulative XP from My planting up to level {n}', 'XP cumulati della mia piantagione fino al livello {n}', 'XP cumulés de Ma plantation jusqu’au niveau {n}', 'Kumulierte XP aus Meine Pflanzung bis Stufe {n}'],
    'xp.axisXp': ['XP acumulada ↑', 'Cumulative XP ↑', 'XP cumulati ↑', 'XP cumulés ↑', 'Kumulierte XP ↑'],
    'xp.axisDay': ['día →', 'day →', 'giorno →', 'jour →', 'Tag →'],
    'xp.todayShort': ['hoy', 'today', 'oggi', 'aujourd’hui', 'heute'],
    'xp.legendPlanting': ['mi plantación · {n} planta', 'my planting · {n} plant', 'la mia piantagione · {n} pianta', 'ma plantation · {n} plant', 'meine Pflanzung · {n} Pflanze'],
    'xp.legendPlantingPlural': ['mi plantación · {n} plantas', 'my planting · {n} plants', 'la mia piantagione · {n} piante', 'ma plantation · {n} plants', 'meine Pflanzung · {n} Pflanzen'],
    'xp.legendTarget': ['nivel {n} · {xp} XP', 'level {n} · {xp} XP', 'livello {n} · {xp} XP', 'niveau {n} · {xp} XP', 'Stufe {n} · {xp} XP'],
    'xp.chartNotePlanting': ['Cada escalón es un día de cosecha de tu plantación. La altura suma la XP de todos los cultivos y plantas que cargaste en Mi plantación; la XP se gana al cosechar, no al vender.', 'Each step is a harvest day in your planting. The height adds the XP of every crop and plant you entered in My planting; XP is earned on harvest, not on sale.', 'Ogni gradino è un giorno di raccolto della tua piantagione. L’altezza somma gli XP di tutte le colture e piante inserite in La mia piantagione; gli XP si guadagnano raccogliendo, non vendendo.', 'Chaque marche est un jour de récolte de votre plantation. La hauteur additionne l’XP de toutes les cultures et plantes saisies dans Ma plantation ; l’XP se gagne à la récolte, pas à la vente.', 'Jede Stufe ist ein Erntetag deiner Pflanzung. Die Höhe summiert die XP aller Kulturen und Pflanzen aus Meine Pflanzung; XP gibt es bei der Ernte, nicht beim Verkauf.'],

    /* ---------- tabla ---------- */
    'ledger.search': ['Buscar cultivo', 'Search crop', 'Cerca coltura', 'Rechercher une culture', 'Kultur suchen'],
    'ledger.placeholder': ['calabaza, tomato, fresa…', 'pumpkin, tomato, strawberry…', 'zucca, pomodoro, fragola…', 'citrouille, tomate, fraise…', 'Kürbis, Tomate, Erdbeere…'],
    'table.crop': ['Cultivo', 'Crop', 'Coltura', 'Culture', 'Kultur'],
    'table.seed': ['Semilla', 'Seed', 'Seme', 'Graine', 'Saatgut'],
    'table.growth': ['Crece', 'Growth', 'Crescita', 'Croissance', 'Wachstum'],
    'table.sell': ['Venta', 'Sale', 'Vendita', 'Vente', 'Verkauf'],
    'table.quality': ['Calidad', 'Quality', 'Qualità', 'Qualité', 'Qualität'],
    'table.process': ['Procesado', 'Processed', 'Lavorato', 'Transformé', 'Verarbeitet'],
    'table.harvests': ['Cosechas', 'Harvests', 'Raccolti', 'Récoltes', 'Ernten'],
    'table.goldTile': ['Oro/parcela', 'Gold/plot', 'Oro/appezzamento', 'Or/parcelle', 'Gold/Feld'],
    'table.goldDay': ['Oro/día', 'Gold/day', 'Oro/giorno', 'Or/jour', 'Gold/Tag'],
    'table.xpTile': ['XP/parcela', 'XP/plot', 'XP/appezzamento', 'XP/parcelle', 'XP/Feld'],
    'table.xpDay': ['XP/día', 'XP/day', 'XP/giorno', 'XP/jour', 'XP/Tag'],
    'table.flags': ['Notas', 'Notes', 'Note', 'Notes', 'Notizen'],
    'table.processTitle': ['Precio por unidad procesada: B = barril, E = encurtidora. Sin Artisan.', 'Price per processed unit: K = keg, P = preserves jar. No Artisan.', 'Prezzo per unità lavorata: B = barile, V = vaso conserve. Senza Artisan.', 'Prix par unité transformée : F = fût, C = conserveuse. Sans Artisan.', 'Preis pro verarbeiteter Einheit: F = Fass, E = Einmachglas. Ohne Artisan.'],
    'table.perGrain': ['/grano', '/grain', '/chicco', '/grain', '/Korn'],
    'table.machineDays': ['{n} días de máquina', '{n} days in machine', '{n} giorni di macchina', '{n} jours de machine', '{n} Tage im Gerät'],
    'table.badgeLimited': ['Limitada', 'Limited', 'Limitata', 'Limitée', 'Begrenzt'],
    'table.badgeLimitedTitle': ['Semilla de fuente limitada', 'Seed from a limited source', 'Seme da fonte limitata', 'Graine de source limitée', 'Saatgut aus begrenzter Quelle'],
    'table.badgeYear2': ['Año 2', 'Year 2', 'Anno 2', 'Année 2', 'Jahr 2'],
    'table.badgeYear2Title': ['Se desbloquea en el año 2', 'Unlocks in year 2', 'Si sblocca nell’anno 2', 'Débloqué en année 2', 'Wird in Jahr 2 freigeschaltet'],
    'table.badgeDay': ['Día {n}', 'Day {n}', 'Giorno {n}', 'Jour {n}', 'Tag {n}'],
    'table.badgeGreenhouse': ['Invernadero', 'Greenhouse', 'Serra', 'Serre', 'Gewächshaus'],
    'table.badgeGreenhouseTitle': ['No se planta al aire libre', 'Cannot be planted outdoors', 'Non si pianta all’aperto', 'Ne se plante pas en plein air', 'Kann nicht draußen gepflanzt werden'],
    'table.badgeTrellis': ['Espaldera', 'Trellis', 'Pergola', 'Treillis', 'Spalier'],
    'table.badgeTrellisTitle': ['No se puede atravesar', 'Cannot walk through it', 'Non si può attraversare', 'Ne peut pas être traversé', 'Kann nicht durchquert werden'],
    'table.badgeGiant': ['Gigante', 'Giant', 'Gigante', 'Géant', 'Riesig'],
    'table.badgeGiantTitle': ['Puede volverse 3×3', 'Can become 3×3', 'Può diventare 3×3', 'Peut devenir 3×3', 'Kann 3×3 werden'],
    'table.badgeScythe': ['Guadaña', 'Scythe', 'Falce', 'Faucille', 'Sense'],
    'table.badgeScytheTitle': ['Se cosecha con guadaña', 'Harvested with a scythe', 'Si raccoglie con la falce', 'Récolté à la faucille', 'Wird mit der Sense geerntet'],
    'table.badgeMulti': ['Multi', 'Multi', 'Multi', 'Multi', 'Multi'],
    'table.badgeTea': ['Días 22-28', 'Days 22-28', 'Giorni 22-28', 'Jours 22-28', 'Tage 22-28'],
    'table.badgeTeaTitle': ['Solo produce la última semana', 'Only produces in the last week', 'Produce solo l’ultima settimana', 'Ne produit que la dernière semaine', 'Produziert nur in der letzten Woche'],
    'table.count': ['{n} cultivo en {season}', '{n} crop in {season}', '{n} coltura in {season}', '{n} culture en {season}', '{n} Kultur im {season}'],
    'table.countPlural': ['{n} cultivos en {season}', '{n} crops in {season}', '{n} colture in {season}', '{n} cultures en {season}', '{n} Kulturen im {season}'],
    'table.empty': ['No hay cultivos que coincidan con “{q}”.', 'No crops match “{q}”.', 'Nessuna coltura corrisponde a “{q}”.', 'Aucune culture ne correspond à « {q} ».', 'Keine Kultur passt zu „{q}“.'],
    'table.qualityTitleNone': ['Sin fertilizante: se usa el precio base, como en las tablas de la wiki.', 'No fertilizer: base price is used, like the wiki tables.', 'Senza fertilizzante: si usa il prezzo base, come nelle tabelle della wiki.', 'Sans engrais : prix de base utilisé, comme dans les tableaux du wiki.', 'Kein Dünger: Grundpreis wird genutzt, wie in den Wiki-Tabellen.'],
    'table.qualityTitle': ['Calidad esperada a Nv {lvl}: {regular} normal, {silver} plata, {gold} oro{iridium}. Venta media ×{avg}.', 'Expected quality at Lv {lvl}: {regular} normal, {silver} silver, {gold} gold{iridium}. Average sale ×{avg}.', 'Qualità attesa al Liv {lvl}: {regular} normale, {silver} argento, {gold} oro{iridium}. Vendita media ×{avg}.', 'Qualité attendue au Niv {lvl} : {regular} normal, {silver} argent, {gold} or{iridium}. Vente moyenne ×{avg}.', 'Erwartete Qualität auf St. {lvl}: {regular} normal, {silver} Silber, {gold} Gold{iridium}. Durchschnittsverkauf ×{avg}.'],
    'table.qualityIridium': [', {pct} iridio', ', {pct} iridium', ', {pct} iridio', ', {pct} iridium', ', {pct} Iridium'],
    'table.noteProcess': ['Oro/parcela y oro/día están calculados con <b>{process}</b>: incluyen el valor procesado de toda la cosecha, sin coste ni tiempo de equipo. La columna Procesado muestra el precio por unidad de barril (B) y encurtidora (E).', 'Gold/plot and gold/day are calculated with <b>{process}</b>: they include the processed value of the whole harvest, with no equipment cost or time. The Processed column shows the price per keg (K) and preserves jar (P) unit.', 'Oro/appezzamento e oro/giorno sono calcolati con <b>{process}</b>: includono il valore lavorato dell’intero raccolto, senza costo né tempo delle attrezzature. La colonna Lavorato mostra il prezzo per unità di barile (B) e vaso conserve (V).', 'Or/parcelle et or/jour sont calculés avec <b>{process}</b> : ils incluent la valeur transformée de toute la récolte, sans coût ni temps du matériel. La colonne Transformé montre le prix par unité de fût (F) et de conserveuse (C).', 'Gold/Feld und Gold/Tag sind mit <b>{process}</b> berechnet: Sie enthalten den verarbeiteten Wert der ganzen Ernte, ohne Gerätekosten oder -zeit. Die Spalte Verarbeitet zeigt den Preis pro Fass- (F) und Einmachglas-Einheit (E).'],
    'table.noteRaw': ['La columna Procesado muestra el precio por unidad en barril (B) y encurtidora (E), sin Artisan. Las flores y la baya de gema dulce no se procesan.', 'The Processed column shows the price per keg (K) and preserves jar (P) unit, without Artisan. Flowers and Sweet Gem Berry cannot be processed.', 'La colonna Lavorato mostra il prezzo per unità in barile (B) e vaso conserve (V), senza Artisan. Fiori e bacca di gemma dolce non si lavorano.', 'La colonne Transformé montre le prix par unité en fût (F) et conserveuse (C), sans Artisan. Les fleurs et la baie de gemme sucrée ne se transforment pas.', 'Die Spalte Verarbeitet zeigt den Preis pro Fass- (F) und Einmachglas-Einheit (E), ohne Artisan. Blumen und Süße Edelsteinbeere lassen sich nicht verarbeiten.'],
    'table.noteQualityNone': ['Sin fertilizante, Calidad queda en ×1,00 y se usa el precio base de la wiki.', 'Without fertilizer, Quality stays at ×1.00 and the wiki base price is used.', 'Senza fertilizzante, Qualità resta ×1,00 e si usa il prezzo base della wiki.', 'Sans engrais, Qualité reste à ×1,00 et le prix de base du wiki est utilisé.', 'Ohne Dünger bleibt Qualität bei ×1,00 und der Wiki-Grundpreis wird genutzt.'],
    'table.noteQuality': ['Con <b>{fert}</b> a Nv {lvl}, Calidad es la venta media esperada: plata ×1,25, oro ×1,5, iridio ×2. El coste del fertilizante ya está descontado en Oro/parcela.', 'With <b>{fert}</b> at Lv {lvl}, Quality is the expected average sale: silver ×1.25, gold ×1.5, iridium ×2. Fertilizer cost is already deducted from Gold/plot.', 'Con <b>{fert}</b> al Liv {lvl}, Qualità è la vendita media attesa: argento ×1,25, oro ×1,5, iridio ×2. Il costo del fertilizzante è già scontato in Oro/appezzamento.', 'Avec <b>{fert}</b> au Niv {lvl}, Qualité est la vente moyenne attendue : argent ×1,25, or ×1,5, iridium ×2. Le coût de l’engrais est déjà déduit de Or/parcelle.', 'Mit <b>{fert}</b> auf St. {lvl} ist Qualität der erwartete Durchschnittsverkauf: Silber ×1,25, Gold ×1,5, Iridium ×2. Die Düngerkosten sind bereits von Gold/Feld abgezogen.'],
    'table.noteQualityProcess': ['Con <b>{fert}</b> el coste del fertilizante entra, pero Calidad no cambia el precio procesado (barril/encurtidora usan la venta base).', 'With <b>{fert}</b> the fertilizer cost is included, but Quality does not change the processed price (keg/preserves jar use the base sale).', 'Con <b>{fert}</b> il costo del fertilizzante entra, ma Qualità non cambia il prezzo lavorato (barile/vaso conserve usano la vendita base).', 'Avec <b>{fert}</b> le coût de l’engrais compte, mais Qualité ne change pas le prix transformé (fût/conserveuse utilisent la vente de base).', 'Mit <b>{fert}</b> zählen die Düngerkosten, aber Qualität ändert den Verarbeitungspreis nicht (Fass/Einmachglas nutzen den Basisverkauf).'],

    /* ---------- pie ---------- */
    'footer.1': ['Hecho a mano con datos de la Stardew Valley Wiki · versión 1.6 · sin frameworks de gráficos.', 'Handmade with data from the Stardew Valley Wiki · version 1.6 · no chart frameworks.', 'Fatto a mano con dati dalla Stardew Valley Wiki · versione 1.6 · senza framework per grafici.', 'Fait main avec les données du Stardew Valley Wiki · version 1.6 · sans framework de graphiques.', 'Handgemacht mit Daten aus dem Stardew Valley Wiki · Version 1.6 · ohne Diagramm-Frameworks.'],
    'footer.2': ['Stardew Valley es de ConcernedApe. Página de fans, sin fines comerciales.', 'Stardew Valley belongs to ConcernedApe. Fan page, non-commercial.', 'Stardew Valley è di ConcernedApe. Pagina fan, senza scopo di lucro.', 'Stardew Valley appartient à ConcernedApe. Page de fan, non commerciale.', 'Stardew Valley gehört ConcernedApe. Fanseite, nicht kommerziell.'],
    'noscript': ['Esta página necesita JavaScript para calcular las cosechas y dibujar los gráficos. Igual podés leer la <a href="privacidad.html">política de privacidad</a>.', 'This page needs JavaScript to calculate harvests and draw the charts. You can still read the <a href="privacidad.html">privacy policy</a>.', 'Questa pagina richiede JavaScript per calcolare i raccolti e disegnare i grafici. Puoi comunque leggere la <a href="privacidad.html">informativa sulla privacy</a>.', 'Cette page nécessite JavaScript pour calculer les récoltes et dessiner les graphiques. Vous pouvez quand même lire la <a href="privacidad.html">politique de confidentialité</a>.', 'Diese Seite braucht JavaScript, um Ernten zu berechnen und Diagramme zu zeichnen. Du kannst trotzdem die <a href="privacidad.html">Datenschutzerklärung</a> lesen.'],
    'consent.label': ['Consentimiento de analítica', 'Analytics consent', 'Consenso analitico', 'Consentement analytics', 'Analyse-Einwilligung'],
    'consent.text': ['Sumo visitas con Google Analytics para saber qué secciones se usan. Sin anuncios, sin vender datos. ¿Aceptás?', 'I count visits with Google Analytics to see which sections get used. No ads, no selling data. Accept?', 'Conto le visite con Google Analytics per capire quali sezioni si usano. Niente pubblicità, niente vendita di dati. Accetti?', 'Je compte les visites avec Google Analytics pour voir quelles sections sont utilisées. Sans publicité ni vente de données. Accepter ?', 'Ich zähle Besuche mit Google Analytics, um zu sehen, welche Bereiche genutzt werden. Keine Werbung, kein Datenverkauf. Akzeptieren?'],
    'consent.accept': ['Aceptar', 'Accept', 'Accetta', 'Accepter', 'Akzeptieren'],
    'consent.reject': ['Solo lo necesario', 'Essential only', 'Solo l’essenziale', 'Essentiel seulement', 'Nur Notwendiges'],
    'consent.more': ['Privacidad', 'Privacy', 'Privacy', 'Confidentialité', 'Datenschutz'],
    'season.spring': ['Primavera', 'Spring', 'Primavera', 'Printemps', 'Frühling'],
    'season.summer': ['Verano', 'Summer', 'Estate', 'Été', 'Sommer'],
    'season.fall': ['Otoño', 'Fall', 'Autunno', 'Automne', 'Herbst'],
    'season.winter': ['Invierno', 'Winter', 'Inverno', 'Hiver', 'Winter'],

    /* ---------- notas / metodología ---------- */
    'notes.crop.title': ['La cuenta del cultivo', 'The crop maths', 'Il conto della coltura', 'Le calcul de la culture', 'Die Kultur-Rechnung'],
    'notes.crop.p1': [
      'Si plantás el día <b>D</b>, la primera cosecha cae en <b>D + días de crecimiento</b>. Si el cultivo rebrota, vuelve a dar cada <b>R</b> días hasta el final de la temporada (o hasta la última estación si es multiestación).',
      'If you plant on day <b>D</b>, the first harvest falls on <b>D + growth days</b>. If the crop regrows, it produces again every <b>R</b> days until the end of the season (or the last season if multi-season).',
      'Se pianti il giorno <b>D</b>, il primo raccolto cade in <b>D + giorni di crescita</b>. Se la coltura ricresce, produce di nuovo ogni <b>R</b> giorni fino alla fine della stagione (o all’ultima stagione se multi-stagione).',
      'Si vous plantez le jour <b>D</b>, la première récolte tombe à <b>D + jours de croissance</b>. Si la culture repousse, elle produit à nouveau tous les <b>R</b> jours jusqu’à la fin de la saison (ou la dernière saison si multi-saison).',
      'Wenn du am Tag <b>D</b> pflanzt, fällt die erste Ernte auf <b>D + Wachstumstage</b>. Wächst die Kultur nach, produziert sie alle <b>R</b> Tage bis zum Saisonende (oder bis zur letzten Saison bei Mehrsaison-Kulturen).',
    ],
    'notes.crop.formula': [
      'primera = D + crecimiento<br>cosechas = 1 + floor((28 − primera) / R)<br>oro = cosechas × rendimiento × venta − semillas<br>oro/día = oro ÷ (crecimiento + (cosechas − 1) × R)<br>XP = cosechas × XP del cultivo',
      'first = D + growth<br>harvests = 1 + floor((28 − first) / R)<br>gold = harvests × yield × sale − seeds<br>gold/day = gold ÷ (growth + (harvests − 1) × R)<br>XP = harvests × crop XP',
      'prima = D + crescita<br>raccolti = 1 + floor((28 − prima) / R)<br>oro = raccolti × resa × vendita − semi<br>oro/giorno = oro ÷ (crescita + (raccolti − 1) × R)<br>XP = raccolti × XP della coltura',
      'première = D + croissance<br>récoltes = 1 + floor((28 − première) / R)<br>or = récoltes × rendement × vente − graines<br>or/jour = or ÷ (croissance + (récoltes − 1) × R)<br>XP = récoltes × XP de la culture',
      'erste = D + Wachstumstage<br>Ernten = 1 + floor((28 − erste) / R)<br>Gold = Ernten × Ertrag × Verkauf − Saatgut<br>Gold/Tag = Gold ÷ (Wachstum + (Ernten − 1) × R)<br>XP = Ernten × Kultur-XP',
    ],
    'notes.crop.p2': [
      'La semilla se paga <b>una vez por siembra</b>. En cultivos de una sola cosecha, si activás <b>resiembra</b>, la parcela se vuelve a sembrar el mismo día de la cosecha y se paga otra semilla.',
      'The seed is paid <b>once per planting</b>. For single-harvest crops, if you enable <b>replant</b>, the plot is sown again on the same harvest day and another seed is paid.',
      'Il seme si paga <b>una volta per semina</b>. Per le colture a raccolto singolo, se attivi <b>risemina</b>, l’appezzamento viene riseminato lo stesso giorno del raccolto e si paga un altro seme.',
      'La graine se paie <b>une fois par plantation</b>. Pour les cultures à récolte unique, si vous activez <b>replanter</b>, la parcelle est ressemée le jour même de la récolte et une autre graine est payée.',
      'Saatgut wird <b>einmal pro Pflanzung</b> bezahlt. Bei Einmal-Ernten wird bei aktivem <b>Nachsäen</b> das Feld am selben Erntetag neu gesät und weiteres Saatgut bezahlt.',
    ],
    'notes.process.title': ['Barril y encurtidora', 'Keg and preserves jar', 'Barile e vaso conserve', 'Fût et conserveuse', 'Fass und Einmachglas'],
    'notes.process.p1': [
      'El <b>barril</b> (keg) convierte fruta en <b>vino</b> a 3× el precio base y verdura en <b>zumo</b> a 2,25×. El trigo, el lúpulo, el café y el té tienen recetas propias. La <b>encurtidora</b> (preserves jar) hace gelatina o encurtidos a <b>2× precio base + 50g</b>.',
      'The <b>keg</b> turns fruit into <b>wine</b> at 3× the base price and vegetables into <b>juice</b> at 2.25×. Wheat, hops, coffee and tea have their own recipes. The <b>preserves jar</b> makes jelly or pickles at <b>2× base price + 50g</b>.',
      'Il <b>barile</b> (keg) trasforma la frutta in <b>vino</b> a 3× il prezzo base e la verdura in <b>succo</b> a 2,25×. Grano, luppolo, caffè e tè hanno ricette proprie. Il <b>vaso da conserve</b> fa gelatina o sottaceti a <b>2× prezzo base + 50g</b>.',
      'Le <b>fût</b> (keg) transforme les fruits en <b>vin</b> à 3× le prix de base et les légumes en <b>jus</b> à 2,25×. Le blé, le houblon, le café et le thé ont leurs propres recettes. La <b>conserveuse</b> fait gelée ou pickles à <b>2× prix de base + 50g</b>.',
      'Das <b>Fass</b> (Keg) macht aus Obst <b>Wein</b> zu 3× Grundpreis und aus Gemüse <b>Saft</b> zu 2,25×. Weizen, Hopfen, Kaffee und Tee haben eigene Rezepte. Das <b>Einmachglas</b> macht Gelee oder Eingelegtes zu <b>2× Grundpreis + 50g</b>.',
    ],
    'notes.process.formula': [
      'barril, fruta: precio = 3 × venta<br>barril, verdura: precio = 2,25 × venta<br>encurtidora: precio = 2 × venta + 50g<br>trigo → cerveza 200g · lúpulo → cerveza pálida 300g<br>5 granos de café → café 150g · 1 hoja de té → té verde 100g<br>tiempos: vino 10.000 min · zumo 6.000 min · encurtidora 4.000 min',
      'keg, fruit: price = 3 × sale<br>keg, vegetable: price = 2.25 × sale<br>preserves jar: price = 2 × sale + 50g<br>wheat → beer 200g · hops → pale ale 300g<br>5 coffee beans → coffee 150g · 1 tea leaf → green tea 100g<br>times: wine 10,000 min · juice 6,000 min · preserves jar 4,000 min',
      'barile, frutta: prezzo = 3 × vendita<br>barile, verdura: prezzo = 2,25 × vendita<br>vaso conserve: prezzo = 2 × vendita + 50g<br>grano → birra 200g · luppolo → birra chiara 300g<br>5 chicchi di caffè → caffè 150g · 1 foglia di tè → tè verde 100g<br>tempi: vino 10.000 min · succo 6.000 min · vaso conserve 4.000 min',
      'fût, fruit : prix = 3 × vente<br>fût, légume : prix = 2,25 × vente<br>conserveuse : prix = 2 × vente + 50g<br>blé → bière 200g · houblon → pale ale 300g<br>5 grains de café → café 150g · 1 feuille de thé → thé vert 100g<br>temps : vin 10 000 min · jus 6 000 min · conserveuse 4 000 min',
      'Fass, Obst: Preis = 3 × Verkauf<br>Fass, Gemüse: Preis = 2,25 × Verkauf<br>Einmachglas: Preis = 2 × Verkauf + 50g<br>Weizen → Bier 200g · Hopfen → Helles Ale 300g<br>5 Kaffeebohnen → Kaffee 150g · 1 Teeblatt → grüner Tee 100g<br>Zeiten: Wein 10.000 Min. · Saft 6.000 Min. · Einmachglas 4.000 Min.',
    ],
    'notes.process.p2': [
      'El precio procesado usa la <b>venta base</b>: la calidad del cultivo no cambia la gelatina ni el vino. Las flores y la <b>baya de gema dulce</b> no se procesan. No cuento el coste del barril/encurtidora, su tiempo de espera ni la profesión <b>Artisan</b>: el oro procesado es una cota superior, igual que el resto de la página.',
      'The processed price uses the <b>base sale</b>: crop quality does not change jelly or wine. Flowers and <b>Sweet Gem Berry</b> cannot be processed. I do not count keg/preserves jar cost, waiting time or the <b>Artisan</b> profession: processed gold is an upper bound, like the rest of the page.',
      'Il prezzo lavorato usa la <b>vendita base</b>: la qualità della coltura non cambia gelatina o vino. Fiori e <b>bacca di gemma dolce</b> non si lavorano. Non conto costo del barile/vaso, attesa né professione <b>Artisan</b>: l’oro lavorato è un limite superiore, come il resto della pagina.',
      'Le prix transformé utilise la <b>vente de base</b> : la qualité de la culture ne change ni la gelée ni le vin. Les fleurs et la <b>baie de gemme sucrée</b> ne se transforment pas. Je ne compte ni le coût du fût/conserveuse, ni l’attente, ni la profession <b>Artisan</b> : l’or transformé est une borne haute, comme le reste de la page.',
      'Der Verarbeitungspreis nutzt den <b>Basisverkauf</b>: Qualität ändert Gelee oder Wein nicht. Blumen und <b>Süße Edelsteinbeere</b> lassen sich nicht verarbeiten. Fass-/Einmachglaskosten, Wartezeit und <b>Artisan</b> zähle ich nicht: Verarbeitetes Gold ist eine Obergrenze, wie der Rest der Seite.',
    ],
    'notes.fert.title': ['Fertilizante y calidad', 'Fertilizer and quality', 'Fertilizzante e qualità', 'Engrais et qualité', 'Dünger und Qualität'],
    'notes.fert.p1': [
      'La calidad se sortea al cosechar. La probabilidad de <b>oro</b> sale del código del juego (1.6):',
      'Quality is rolled on harvest. The <b>gold</b> chance comes from the game code (1.6):',
      'La qualità si sorteggia al raccolto. La probabilità di <b>oro</b> viene dal codice del gioco (1.6):',
      'La qualité est tirée à la récolte. La probabilité d’<b>or</b> vient du code du jeu (1.6) :',
      'Die Qualität wird bei der Ernte ausgewürfelt. Die <b>Gold</b>-Chance stammt aus dem Spielcode (1.6):',
    ],
    'notes.fert.formula': [
      'oro = 0,2·(Nv/10) + 0,2·nivelFert·((Nv+2)/12) + 0,01<br>plata = (1 − oro) × min(0,75, 2·oro)<br>delujo: iridio = oro/2 · plata = resto · nunca sale normal<br>venta: normal ×1 · plata ×1,25 · oro ×1,5 · iridio ×2',
      'gold = 0.2·(Lv/10) + 0.2·fertLevel·((Lv+2)/12) + 0.01<br>silver = (1 − gold) × min(0.75, 2·gold)<br>deluxe: iridium = gold/2 · silver = rest · never normal<br>sale: normal ×1 · silver ×1.25 · gold ×1.5 · iridium ×2',
      'oro = 0,2·(Liv/10) + 0,2·livFert·((Liv+2)/12) + 0,01<br>argento = (1 − oro) × min(0,75, 2·oro)<br>deluxe: iridio = oro/2 · argento = resto · mai normale<br>vendita: normale ×1 · argento ×1,25 · oro ×1,5 · iridio ×2',
      'or = 0,2·(Niv/10) + 0,2·nivEngrais·((Niv+2)/12) + 0,01<br>argent = (1 − or) × min(0,75, 2·or)<br>luxe : iridium = or/2 · argent = reste · jamais normal<br>vente : normal ×1 · argent ×1,25 · or ×1,5 · iridium ×2',
      'Gold = 0,2·(St/10) + 0,2·Düngerstufe·((St+2)/12) + 0,01<br>Silber = (1 − Gold) × min(0,75, 2·Gold)<br>Deluxe: Iridium = Gold/2 · Silber = Rest · nie normal<br>Verkauf: normal ×1 · Silber ×1,25 · Gold ×1,5 · Iridium ×2',
    ],
    'notes.fert.p2': [
      'El <b>básico</b> cuesta 100g, el de <b>calidad</b> 150g y el <b>delujo</b> 250g. Se paga por siembra; en cultivos que rebrotan se aplica una sola vez. La calidad no cambia la XP ni el precio de barril/encurtidora: si vas a procesar, el fertilizante sólo suma coste.',
      '<b>Basic</b> costs 100g, <b>quality</b> 150g and <b>deluxe</b> 250g. It is paid per planting; for regrowing crops it is applied once. Quality changes neither XP nor keg/preserves jar price: if you process, fertilizer only adds cost.',
      'Il <b>base</b> costa 100g, quello di <b>qualità</b> 150g e il <b>deluxe</b> 250g. Si paga per semina; nelle colture che ricrescono si applica una volta. La qualità non cambia XP né prezzo di barile/vaso: se lavori, il fertilizzante aggiunge solo costo.',
      'L’<b>engrais de base</b> coûte 100g, celui de <b>qualité</b> 150g et le <b>de luxe</b> 250g. Il se paie par plantation ; pour les cultures qui repoussent, une seule fois. La qualité ne change ni l’XP ni le prix fût/conserveuse : si vous transformez, l’engrais ne fait qu’ajouter du coût.',
      '<b>Basis</b>-Dünger kostet 100g, <b>Qualität</b> 150g und <b>Deluxe</b> 250g. Er wird pro Pflanzung bezahlt; bei nachwachsenden Kulturen einmal. Qualität ändert weder XP noch Fass-/Einmachglaspres: Wenn du verarbeitest, kostet Dünger nur extra.',
    ],
    'notes.planting.title': ['Mi plantación', 'My planting', 'La mia piantagione', 'Ma plantation', 'Meine Pflanzung'],
    'notes.planting.p': [
      'Para cada cultivo comparo tres ingresos con la misma cantidad: <b>crudo</b> (con la calidad esperada), <b>barril</b> y <b>encurtidora</b>. La semilla y el fertilizante cuestan lo mismo en los tres destinos, así que la columna con más oro también es la de más ganancia; el mejor se marca en verde. No sumo el coste ni el tiempo del equipo.',
      'For each crop I compare three revenues for the same quantity: <b>raw</b> (with expected quality), <b>keg</b> and <b>preserves jar</b>. Seed and fertilizer cost the same in all three destinations, so the column with the most gold is also the most profitable; the best is marked in green. I do not add equipment cost or time.',
      'Per ogni coltura confronto tre ricavi con la stessa quantità: <b>crudo</b> (con la qualità attesa), <b>barile</b> e <b>vaso conserve</b>. Seme e fertilizzante costano uguale nelle tre destinazioni, quindi la colonna con più oro è anche la più redditizia; la migliore è segnata in verde. Non sommo costo né tempo delle attrezzature.',
      'Pour chaque culture, je compare trois revenus pour la même quantité : <b>brut</b> (avec la qualité attendue), <b>fût</b> et <b>conserveuse</b>. Graine et engrais coûtent pareil dans les trois destinations, donc la colonne avec le plus d’or est aussi la plus rentable ; la meilleure est en vert. Je n’ajoute ni coût ni temps du matériel.',
      'Für jede Kultur vergleiche ich drei Erlöse bei gleicher Menge: <b>roh</b> (mit erwarteter Qualität), <b>Fass</b> und <b>Einmachglas</b>. Saatgut und Dünger kosten bei allen drei Zielen gleich, also ist die Spalte mit dem meisten Gold auch die profitabelste; das Beste ist grün markiert. Gerätekosten und -zeit zähle ich nicht.',
    ],
    'notes.lp.title': ['La cuenta de la LP', 'The LP maths', 'Il conto della LP', 'Le calcul de la LP', 'Die LP-Rechnung'],
    'notes.lp.formula': [
      'max  Σ πᵢ · xᵢ<br>s.a. Σ xᵢ ≤ parcelas<br>&nbsp;&nbsp;&nbsp;&nbsp;Σ cᵢ · xᵢ ≤ oro<br>&nbsp;&nbsp;&nbsp;&nbsp;xᵢ ≥ 0',
      'max  Σ πᵢ · xᵢ<br>s.t. Σ xᵢ ≤ plots<br>&nbsp;&nbsp;&nbsp;&nbsp;Σ cᵢ · xᵢ ≤ gold<br>&nbsp;&nbsp;&nbsp;&nbsp;xᵢ ≥ 0',
      'max  Σ πᵢ · xᵢ<br>s.v. Σ xᵢ ≤ appezzamenti<br>&nbsp;&nbsp;&nbsp;&nbsp;Σ cᵢ · xᵢ ≤ oro<br>&nbsp;&nbsp;&nbsp;&nbsp;xᵢ ≥ 0',
      'max  Σ πᵢ · xᵢ<br>s.c. Σ xᵢ ≤ parcelles<br>&nbsp;&nbsp;&nbsp;&nbsp;Σ cᵢ · xᵢ ≤ or<br>&nbsp;&nbsp;&nbsp;&nbsp;xᵢ ≥ 0',
      'max  Σ πᵢ · xᵢ<br>u.d.N. Σ xᵢ ≤ Felder<br>&nbsp;&nbsp;&nbsp;&nbsp;Σ cᵢ · xᵢ ≤ Gold<br>&nbsp;&nbsp;&nbsp;&nbsp;xᵢ ≥ 0',
    ],
    'notes.lp.p': [
      '<b>xᵢ</b> son parcelas del cultivo i, <b>πᵢ</b> su ganancia por parcela y <b>cᵢ</b> lo que cuestan sus semillas en la temporada. Con dos restricciones, el óptimo básico usa como mucho dos cultivos; el resto queda en cero. La tabla simplex final está en cada columna.',
      '<b>xᵢ</b> are plots of crop i, <b>πᵢ</b> its profit per plot and <b>cᵢ</b> what its seeds cost in the season. With two constraints, the basic optimum uses at most two crops; the rest stay at zero. The final simplex table is in each column.',
      '<b>xᵢ</b> sono appezzamenti della coltura i, <b>πᵢ</b> il profitto per appezzamento e <b>cᵢ</b> il costo dei semi nella stagione. Con due vincoli, l’ottimo di base usa al massimo due colture; le altre restano a zero. La tabella simplex finale è in ogni colonna.',
      '<b>xᵢ</b> sont les parcelles de la culture i, <b>πᵢ</b> son profit par parcelle et <b>cᵢ</b> le coût de ses graines dans la saison. Avec deux contraintes, l’optimum de base utilise au plus deux cultures ; les autres restent à zéro. Le tableau simplex final est dans chaque colonne.',
      '<b>xᵢ</b> sind Felder der Kultur i, <b>πᵢ</b> ihr Gewinn pro Feld und <b>cᵢ</b> die Saatgutkosten der Saison. Bei zwei Nebenbedingungen nutzt das Basisoptimum höchstens zwei Kulturen; der Rest bleibt null. Die finale Simplex-Tabelle steht in jeder Spalte.',
    ],
    'notes.assumptions.title': ['Supuestos de esta corrida', 'Assumptions for this run', 'Ipotesi di questa esecuzione', 'Hypothèses de ce calcul', 'Annahmen für diesen Lauf'],
    'notes.outside.title': ['Lo que no entra', 'What is not included', 'Cosa non è incluso', 'Ce qui n’est pas inclus', 'Was nicht enthalten ist'],
    'notes.outside.li1': [
      'Profesión <b>Tiller</b> (+10% al precio base). El fertilizante y la calidad sí entran, pero sólo en venta cruda: el procesado usa el precio base.',
      '<b>Tiller</b> profession (+10% base price). Fertilizer and quality are included, but only for raw sales: processing uses the base price.',
      'Professione <b>Tiller</b> (+10% al prezzo base). Fertilizzante e qualità entrano, ma solo nella vendita cruda: la lavorazione usa il prezzo base.',
      'Profession <b>Tiller</b> (+10 % au prix de base). Engrais et qualité comptent, mais seulement en vente brute : la transformation utilise le prix de base.',
      'Beruf <b>Tiller</b> (+10 % Grundpreis). Dünger und Qualität zählen, aber nur beim Rohverkauf: Verarbeitung nutzt den Grundpreis.',
    ],
    'notes.outside.li2': [
      '<b>Artisan</b> (+40% a vino, zumo, gelatina y encurtidos), envejecido en bodega, deshidratador ni miel.',
      '<b>Artisan</b> (+40% to wine, juice, jelly and pickles), cask aging, dehydrator or honey.',
      '<b>Artisan</b> (+40% a vino, succo, gelatina e sottaceti), invecchiamento in botte, essiccatore o miele.',
      '<b>Artisan</b> (+40 % au vin, jus, gelée et pickles), vieillissement en fût, déshydrateur ou miel.',
      '<b>Artisan</b> (+40 % auf Wein, Saft, Gelee und Eingelegtes), Fassreifung, Dörrgerät oder Honig.',
    ],
    'notes.outside.li3': [
      'Coste de barriles/encurtidoras y el tiempo de procesado: el oro procesado asume equipo suficiente.',
      'Keg/preserves jar cost and processing time: processed gold assumes enough equipment.',
      'Costo di barili/vasi e tempo di lavorazione: l’oro lavorato assume attrezzature sufficienti.',
      'Coût des fûts/conserveuses et temps de transformation : l’or transformé suppose un matériel suffisant.',
      'Kosten für Fässer/Einmachgläser und Verarbeitungszeit: Verarbeitetes Gold setzt genug Geräte voraus.',
    ],
    'notes.outside.li4': [
      'Cuervos, suerte, energía, riego ni caminos entre espalderas.',
      'Crows, luck, energy, watering or paths between trellises.',
      'Corvi, fortuna, energia, irrigazione o sentieri tra i pergolati.',
      'Corbeaux, chance, énergie, arrosage ou chemins entre treillis.',
      'Krähen, Glück, Energie, Gießen oder Wege zwischen Spalieren.',
    ],
    'notes.outside.li5': [
      'Extras raros de cosecha: solo cuento el <b>1,25 de la patata</b>, documentado en la wiki. El resto se ignora, igual que en sus tablas de oro/día.',
      'Rare harvest extras: I only count the <b>potato’s 1.25</b>, documented on the wiki. The rest are ignored, as in its gold/day tables.',
      'Extra rari di raccolto: conto solo il <b>1,25 della patata</b>, documentato sulla wiki. Il resto è ignorato, come nelle sue tabelle oro/giorno.',
      'Extras rares de récolte : je ne compte que le <b>1,25 de la pomme de terre</b>, documenté sur le wiki. Le reste est ignoré, comme dans ses tableaux or/jour.',
      'Seltene Ernte-Extras: Ich zähle nur die <b>1,25 der Kartoffel</b>, wie im Wiki dokumentiert. Der Rest wird ignoriert, wie in den Gold/Tag-Tabellen.',
    ],
    'notes.outside.li6': [
      'Semillas limitadas: entran con <b>coste 0</b> solo si activás la casilla. Es una cota superior, no una recomendación de compra.',
      'Limited seeds: they enter at <b>cost 0</b> only if you tick the box. It is an upper bound, not a buying recommendation.',
      'Semi limitati: entrano a <b>costo 0</b> solo se attivi la casella. È un limite superiore, non un consiglio d’acquisto.',
      'Graines limitées : elles entrent à <b>coût 0</b> seulement si vous cochez la case. C’est une borne haute, pas une recommandation d’achat.',
      'Begrenztes Saatgut: Es zählt nur bei aktiviertem Kästchen mit <b>Kosten 0</b>. Das ist eine Obergrenze, keine Kaufempfehlung.',
    ],
    'notes.prices.title': ['Precios y rarezas', 'Prices and rarities', 'Prezzi e rarità', 'Prix et raretés', 'Preise und Besonderheiten'],
    'notes.prices.p1': [
      'Uso el precio más barato habitual: <b>Pierre</b>, <b>Oasis</b> o <b>Festival del Huevo</b>. Joja puede cambiar la cuenta (el girasol, por ejemplo, cuesta 125g allí). El ajo, la alcachofa y la lombarda requieren año 2. La fresa solo se compra el día 13 del Festival del Huevo; se asume que guardaste semillas.',
      'I use the usual cheapest price: <b>Pierre</b>, <b>Oasis</b> or the <b>Egg Festival</b>. Joja can change the maths (sunflower, for example, costs 125g there). Garlic, artichoke and red cabbage require year 2. Strawberry is only sold on day 13 at the Egg Festival; seeds are assumed saved.',
      'Uso il prezzo più basso abituale: <b>Pierre</b>, <b>Oasi</b> o <b>Festival delle Uova</b>. Joja può cambiare i conti (il girasole, per esempio, lì costa 125g). Aglio, carciofo e cavolo rosso richiedono l’anno 2. La fragola si compra solo il giorno 13 al Festival delle Uova; si presume che tu abbia conservato i semi.',
      'J’utilise le prix le moins cher habituel : <b>Pierre</b>, <b>Oasis</b> ou le <b>Festival des œufs</b>. Joja peut changer le calcul (le tournesol, par exemple, y coûte 125g). Ail, artichaut et chou rouge exigent l’année 2. La fraise ne s’achète que le jour 13 au Festival des œufs ; on suppose les graines gardées.',
      'Ich nutze den üblichen günstigsten Preis: <b>Pierre</b>, <b>Oase</b> oder das <b>Eierfest</b>. Joja kann die Rechnung ändern (Sonnenblume kostet dort z. B. 125g). Knoblauch, Artischocke und Rotkohl brauchen Jahr 2. Erdbeeren gibt es nur am Tag 13 beim Eierfest; Saatgut gilt als aufbewahrt.',
    ],
    'notes.prices.p2': [
      'El <b>higo chumbo</b> solo va en invernadero, maceta o Isla Jengibre. Las <b>hojas de té</b> producen solo los días 22-28, dan 0 XP y no entran en el optimizador.',
      '<b>Cactus fruit</b> only grows in the greenhouse, a pot or Ginger Island. <b>Tea leaves</b> only produce on days 22-28, give 0 XP and are excluded from the optimizer.',
      'Il <b>fico d’India</b> va solo in serra, in vaso o sull’Isola Zenzero. Le <b>foglie di tè</b> producono solo nei giorni 22-28, danno 0 XP e non entrano nell’ottimizzatore.',
      'La <b>figue de Barbarie</b> ne pousse qu’en serre, en pot ou sur l’île Gingembre. Les <b>feuilles de thé</b> ne produisent que les jours 22-28, donnent 0 XP et sont exclues de l’optimiseur.',
      'Die <b>Kaktusfeige</b> wächst nur im Gewächshaus, im Topf oder auf Ginger Island. <b>Teeblätter</b> produzieren nur an Tagen 22-28, geben 0 XP und sind vom Optimierer ausgeschlossen.',
    ],
    'notes.review.title': ['Revisión', 'Review', 'Revisione', 'Vérification', 'Prüfung'],
    'notes.review.p1': [
      'Datos cruzados contra las tablas de <a href="https://stardewvalleywiki.com/Crops" target="_blank" rel="noopener">Crops</a> y <a href="https://stardewvalleywiki.com/Farming" target="_blank" rel="noopener">Farming</a> el 24/11/2026. Los <b>41 valores de oro/día</b> y los <b>44 XP</b> de cultivo coinciden con la wiki; la fórmula de XP (<code>16·ln(0,018·precio+1)</code>) también se comprobó cultivo por cultivo. Los precios de <a href="https://stardewvalleywiki.com/Keg" target="_blank" rel="noopener">barril</a> y <a href="https://stardewvalleywiki.com/Preserves_Jar" target="_blank" rel="noopener">encurtidora</a> se comprobaron aparte.',
      'Data checked against the <a href="https://stardewvalleywiki.com/Crops" target="_blank" rel="noopener">Crops</a> and <a href="https://stardewvalleywiki.com/Farming" target="_blank" rel="noopener">Farming</a> tables on 24/11/2026. The <b>41 gold/day values</b> and <b>44 crop XP</b> values match the wiki; the XP formula (<code>16·ln(0.018·price+1)</code>) was also checked crop by crop. <a href="https://stardewvalleywiki.com/Keg" target="_blank" rel="noopener">Keg</a> and <a href="https://stardewvalleywiki.com/Preserves_Jar" target="_blank" rel="noopener">preserves jar</a> prices were checked separately.',
      'Dati confrontati con le tabelle <a href="https://stardewvalleywiki.com/Crops" target="_blank" rel="noopener">Crops</a> e <a href="https://stardewvalleywiki.com/Farming" target="_blank" rel="noopener">Farming</a> il 24/11/2026. I <b>41 valori oro/giorno</b> e i <b>44 XP</b> delle colture coincidono con la wiki; anche la formula XP (<code>16·ln(0,018·prezzo+1)</code>) è stata verificata coltura per coltura. I prezzi di <a href="https://stardewvalleywiki.com/Keg" target="_blank" rel="noopener">barile</a> e <a href="https://stardewvalleywiki.com/Preserves_Jar" target="_blank" rel="noopener">vaso conserve</a> sono stati controllati a parte.',
      'Données vérifiées avec les tableaux <a href="https://stardewvalleywiki.com/Crops" target="_blank" rel="noopener">Crops</a> et <a href="https://stardewvalleywiki.com/Farming" target="_blank" rel="noopener">Farming</a> le 24/11/2026. Les <b>41 valeurs or/jour</b> et les <b>44 XP</b> de culture correspondent au wiki ; la formule d’XP (<code>16·ln(0,018·prix+1)</code>) a aussi été vérifiée culture par culture. Les prix du <a href="https://stardewvalleywiki.com/Keg" target="_blank" rel="noopener">fût</a> et de la <a href="https://stardewvalleywiki.com/Preserves_Jar" target="_blank" rel="noopener">conserveuse</a> ont été vérifiés séparément.',
      'Daten gegen die Tabellen <a href="https://stardewvalleywiki.com/Crops" target="_blank" rel="noopener">Crops</a> und <a href="https://stardewvalleywiki.com/Farming" target="_blank" rel="noopener">Farming</a> am 24.11.2026 geprüft. Die <b>41 Gold/Tag-Werte</b> und <b>44 Kultur-XP</b> stimmen mit dem Wiki überein; die XP-Formel (<code>16·ln(0,018·Preis+1)</code>) wurde ebenfalls Kultur für Kultur geprüft. Die Preise für <a href="https://stardewvalleywiki.com/Keg" target="_blank" rel="noopener">Fass</a> und <a href="https://stardewvalleywiki.com/Preserves_Jar" target="_blank" rel="noopener">Einmachglas</a> wurden separat geprüft.',
    ],

    /* ---------- dinámico: veredicto ---------- */
    'verdict.emptyTitle': ['Hoy no alcanza ninguna cosecha.', 'No crop can be harvested today.', 'Oggi nessun raccolto arriva a maturazione.', 'Aucune récolte n’arrive à maturité aujourd’hui.', 'Heute schafft es keine Ernte.'],
    'verdict.emptyBody': ['El día {day} queda demasiado cerca del final de {season}. Guardá la semilla para la próxima temporada.', 'Day {day} is too close to the end of {season}. Save the seed for next season.', 'Il giorno {day} è troppo vicino alla fine di {season}. Conserva il seme per la prossima stagione.', 'Le jour {day} est trop proche de la fin de {season}. Gardez la graine pour la saison prochaine.', 'Tag {day} liegt zu nah am Ende von {season}. Spar das Saatgut für die nächste Saison.'],
    'verdict.emptySmall': ['Si activás “cruzar estación”, el trigo, el maíz y el girasol todavía pueden madurar en la estación siguiente.', 'If you enable “cross seasons”, wheat, corn and sunflower can still ripen next season.', 'Se attivi “cambio stagione”, grano, mais e girasole possono ancora maturare nella stagione successiva.', 'Si vous activez « passer la saison », le blé, le maïs et le tournesol peuvent encore mûrir la saison suivante.', 'Mit „Saisonwechsel“ können Weizen, Mais und Sonnenblume noch in der nächsten Saison reifen.'],
    'podium.goldKicker': ['más oro hoy', 'most gold today', 'più oro oggi', 'plus d’or aujourd’hui', 'meistes Gold heute'],
    'podium.xpKicker': ['más XP hoy', 'most XP today', 'più XP oggi', 'plus d’XP aujourd’hui', 'meiste XP heute'],
    'podium.goldLabel': ['ganancia por parcela', 'profit per plot', 'profitto per appezzamento', 'profit par parcelle', 'Gewinn pro Feld'],
    'podium.xpLabel': ['XP por parcela', 'XP per plot', 'XP per appezzamento', 'XP par parcelle', 'XP pro Feld'],
    'podium.goldPerDay': ['g / día de cultivo', 'g / growing day', 'g / giorno di coltura', 'g / jour de culture', 'g / Wachstumstag'],
    'podium.xpPerDay': ['XP / día de ciclo', 'XP / cycle day', 'XP / giorno di ciclo', 'XP / jour de cycle', 'XP / Zyklustag'],
    'podium.goldTile': ['oro / parcela', 'gold / plot', 'oro / appezzamento', 'or / parcelle', 'Gold / Feld'],
    'podium.harvests': ['cosechas', 'harvests', 'raccolti', 'récoltes', 'Ernten'],
    'podium.plantings': ['siembras', 'plantings', 'semine', 'plantations', 'Pflanzungen'],
    'podium.noSurprise': ['Sin sorpresas: es la mejor cuenta de hoy.', 'No surprises: it is today’s best maths.', 'Nessuna sorpresa: è il miglior conto di oggi.', 'Sans surprise : c’est le meilleur calcul du jour.', 'Keine Überraschung: die beste Rechnung von heute.'],
    'podium.stampToday': ['HOY', 'TODAY', 'OGGI', 'AUJ.', 'HEUTE'],
    'note.firstHarvest': ['Primera cosecha: {date}.', 'First harvest: {date}.', 'Primo raccolto: {date}.', 'Première récolte : {date}.', 'Erste Ernte: {date}.'],
    'note.continues': ['Sigue hasta {season} 28.', 'Continues until {season} 28.', 'Continua fino al 28 di {season}.', 'Continue jusqu’au 28 {season}.', 'Läuft bis {season} 28.'],
    'note.replantOne': ['Resiembra {n} vez en la temporada.', 'Replanted {n} time this season.', 'Riseminato {n} volta nella stagione.', 'Replanté {n} fois dans la saison.', '{n} Mal in der Saison nachgesät.'],
    'note.replantMany': ['Resiembra {n} veces en la temporada.', 'Replanted {n} times this season.', 'Riseminato {n} volte nella stagione.', 'Replanté {n} fois dans la saison.', '{n} Mal in der Saison nachgesät.'],
    'note.process': ['{product}: {price} por unidad ({formula}). El tiempo y el coste del equipo no están incluidos.', '{product}: {price} per unit ({formula}). Equipment time and cost are not included.', '{product}: {price} per unità ({formula}). Tempo e costo delle attrezzature non sono inclusi.', '{product} : {price} par unité ({formula}). Le temps et le coût du matériel ne sont pas inclus.', '{product}: {price} pro Einheit ({formula}). Gerätezeit und -kosten sind nicht enthalten.'],
    'note.fertAvg': ['{fert} a Nv {lvl}: venta media ×{avg} ({silver} plata, {gold} oro{iridium}).', '{fert} at Lv {lvl}: average sale ×{avg} ({silver} silver, {gold} gold{iridium}).', '{fert} al Liv {lvl}: vendita media ×{avg} ({silver} argento, {gold} oro{iridium}).', '{fert} au Niv {lvl} : vente moyenne ×{avg} ({silver} argent, {gold} or{iridium}).', '{fert} auf St. {lvl}: Durchschnittsverkauf ×{avg} ({silver} Silber, {gold} Gold{iridium}).'],
    'note.fertIridium': [', {pct} iridio', ', {pct} iridium', ', {pct} iridio', ', {pct} iridium', ', {pct} Iridium'],
    'note.fertProcess': ['{fert}: la venta con {process} usa el precio base, así que la calidad no suma oro; igual pagás el fertilizante.', '{fert}: selling with {process} uses the base price, so quality adds no gold; you still pay for fertilizer.', '{fert}: la vendita con {process} usa il prezzo base, quindi la qualità non aggiunge oro; il fertilizzante lo paghi comunque.', '{fert} : la vente avec {process} utilise le prix de base, donc la qualité n’ajoute pas d’or ; l’engrais est payé quand même.', '{fert}: Der Verkauf mit {process} nutzt den Grundpreis, Qualität bringt also kein Gold; Dünger zahlst du trotzdem.'],
    'note.limited': ['Semilla de fuente limitada: no se compra con oro. Coste asumido 0.', 'Seed from a limited source: cannot be bought with gold. Cost assumed 0.', 'Seme da fonte limitata: non si compra con oro. Costo ipotizzato 0.', 'Graine de source limitée : non achetée avec de l’or. Coût supposé 0.', 'Saatgut aus begrenzter Quelle: nicht mit Gold kaufbar. Kosten 0 angenommen.'],
    'note.negative': ['Aun así, hoy no deja ganancia positiva.', 'Even so, it leaves no positive profit today.', 'Anche così, oggi non lascia un profitto positivo.', 'Malgré tout, aucun profit positif aujourd’hui.', 'Trotzdem bleibt heute kein positiver Gewinn.'],
    'note.trellis': ['Espaldera: deja pasillos en el diseño real.', 'Trellis: leave walkways in the real layout.', 'Pergola: lascia dei passaggi nel layout reale.', 'Treillis : laissez des allées dans l’agencement réel.', 'Spalier: Lass im echten Layout Wege frei.'],
    'note.giant': ['Puede volverse cultivo gigante; no lo cuento.', 'It can become a giant crop; I do not count it.', 'Può diventare una coltura gigante; non la conto.', 'Peut devenir une culture géante ; je ne la compte pas.', 'Kann eine Riesenkultur werden; ich zähle sie nicht.'],

    /* ---------- dinámico: gráficos ---------- */
    'charts.empty': ['Nada que dibujar hoy: ningún cultivo alcanza a cosechar.', 'Nothing to draw today: no crop reaches harvest.', 'Niente da disegnare oggi: nessuna coltura arriva al raccolto.', 'Rien à dessiner aujourd’hui : aucune culture n’atteint la récolte.', 'Heute nichts zu zeichnen: keine Kultur schafft die Ernte.'],
    'charts.gold': ['oro', 'gold', 'oro', 'or', 'Gold'],
    'charts.xp': ['XP', 'XP', 'XP', 'XP', 'XP'],
    'charts.perDay': ['por día', 'per day', 'al giorno', 'par jour', 'pro Tag'],
    'charts.perSeason': ['por temporada', 'per season', 'a stagione', 'par saison', 'pro Saison'],
    'charts.barTitle': ['{crop}: {value} {unit} · {harvests} cosechas · {plantings} siembras', '{crop}: {value} {unit} · {harvests} harvests · {plantings} plantings', '{crop}: {value} {unit} · {harvests} raccolti · {plantings} semine', '{crop} : {value} {unit} · {harvests} récoltes · {plantings} plantations', '{crop}: {value} {unit} · {harvests} Ernten · {plantings} Pflanzungen'],
    'charts.fallbackNote': ['No hay semillas comprables hoy: se muestra la mejor opción limitada. <b>No es una recomendación de compra.</b>', 'No seeds can be bought today: the best limited option is shown. <b>This is not a buying recommendation.</b>', 'Oggi non ci sono semi acquistabili: si mostra la migliore opzione limitata. <b>Non è un consiglio d’acquisto.</b>', 'Aucune graine achetable aujourd’hui : la meilleure option limitée est affichée. <b>Ce n’est pas une recommandation d’achat.</b>', 'Heute ist kein Saatgut kaufbar: die beste begrenzte Option wird gezeigt. <b>Keine Kaufempfehlung.</b>'],
    'charts.procNote': ['Oro con <b>{process}</b>: incluye el valor procesado de toda la cosecha, pero no el coste ni el tiempo del equipo. ', 'Gold with <b>{process}</b>: includes the processed value of the whole harvest, but not equipment cost or time. ', 'Oro con <b>{process}</b>: include il valore lavorato dell’intero raccolto, ma non costo né tempo delle attrezzature. ', 'Or avec <b>{process}</b> : inclut la valeur transformée de toute la récolte, sans coût ni temps du matériel. ', 'Gold mit <b>{process}</b>: enthält den verarbeiteten Wert der ganzen Ernte, aber keine Gerätekosten oder -zeit. '],
    'charts.replantOn': ['Con resiembra: las cosechas repetidas de cultivos de una sola cosecha ya están contadas.', 'With replant: repeated harvests of single-harvest crops are already counted.', 'Con risemina: i raccolti ripetuti delle colture a raccolto singolo sono già contati.', 'Avec replantation : les récoltes répétées des cultures à récolte unique sont déjà comptées.', 'Mit Nachsäen: wiederholte Ernten von Einmal-Kulturen sind bereits gezählt.'],
    'charts.replantOff': ['Una sola siembra por parcela.', 'One planting per plot.', 'Una sola semina per appezzamento.', 'Une seule plantation par parcelle.', 'Eine Pflanzung pro Feld.'],
    'charts.crossOn': ['Los multiestación siguen hasta su última estación.', 'Multi-season crops continue to their last season.', 'Le multi-stagione continuano fino all’ultima stagione.', 'Les cultures multi-saisons continuent jusqu’à leur dernière saison.', 'Mehrsaison-Kulturen laufen bis zu ihrer letzten Saison.'],
    'charts.crossOff': ['Todo se corta al día 28.', 'Everything stops on day 28.', 'Tutto si ferma al giorno 28.', 'Tout s’arrête au jour 28.', 'Alles endet am Tag 28.'],
    'charts.scatterEmpty': ['Sin datos para el mapa.', 'No data for the map.', 'Nessun dato per la mappa.', 'Aucune donnée pour la carte.', 'Keine Daten für die Karte.'],
    'charts.xpAxis': ['XP por parcela →', 'XP per plot →', 'XP per appezzamento →', 'XP par parcelle →', 'XP pro Feld →'],
    'charts.goldAxis': ['oro por parcela ↑', 'gold per plot ↑', 'oro per appezzamento ↑', 'or par parcelle ↑', 'Gold pro Feld ↑'],
    'charts.dotTitle': ['{crop}: {gold} y {xp} por parcela', '{crop}: {gold} and {xp} per plot', '{crop}: {gold} e {xp} per appezzamento', '{crop} : {gold} et {xp} par parcelle', '{crop}: {gold} und {xp} pro Feld'],
    'charts.scatterNote': ['Cada punto es una parcela plantada hoy y cosechada hasta el final de la temporada. Arriba a la derecha: mucho oro y mucha XP.', 'Each dot is one plot planted today and harvested to the end of the season. Top right: lots of gold and lots of XP.', 'Ogni punto è un appezzamento piantato oggi e raccolto fino alla fine della stagione. In alto a destra: molto oro e molta XP.', 'Chaque point est une parcelle plantée aujourd’hui et récoltée jusqu’à la fin de la saison. En haut à droite : beaucoup d’or et d’XP.', 'Jeder Punkt ist ein heute gepflanztes Feld, geerntet bis zum Saisonende. Oben rechts: viel Gold und viel XP.'],
    'charts.procNoteShort': ['Oro con <b>{process}</b> (sin coste ni tiempo de equipo). ', 'Gold with <b>{process}</b> (no equipment cost or time). ', 'Oro con <b>{process}</b> (senza costo né tempo delle attrezzature). ', 'Or avec <b>{process}</b> (sans coût ni temps du matériel). ', 'Gold mit <b>{process}</b> (ohne Gerätekosten oder -zeit). '],
    'charts.limitedIncluded': ['Opciones limitadas incluidas. ', 'Limited options included. ', 'Opzioni limitate incluse. ', 'Options limitées incluses. ', 'Begrenzte Optionen enthalten. '],

    /* ---------- dinámico: calendario ---------- */
    'cal.pick': ['Elegí un cultivo para ver su calendario.', 'Pick a crop to see its calendar.', 'Scegli una coltura per il calendario.', 'Choisissez une culture pour son calendrier.', 'Wähle eine Kultur für den Kalender.'],
    'cal.harvest': ['cosecha', 'harvest', 'raccolto', 'récolte', 'Ernte'],
    'cal.plant': ['siembra', 'planting', 'semina', 'plantation', 'Pflanzung'],
    'cal.summary': ['Primera: <b>{first}</b> · Última: <b>{last}</b> · {plantings} · {harvests}.', 'First: <b>{first}</b> · Last: <b>{last}</b> · {plantings} · {harvests}.', 'Primo: <b>{first}</b> · Ultimo: <b>{last}</b> · {plantings} · {harvests}.', 'Première : <b>{first}</b> · Dernière : <b>{last}</b> · {plantings} · {harvests}.', 'Erste: <b>{first}</b> · Letzte: <b>{last}</b> · {plantings} · {harvests}.'],
    'cal.sumPlant': ['{n} siembra', '{n} planting', '{n} semina', '{n} plantation', '{n} Pflanzung'],
    'cal.sumPlantPlural': ['{n} siembras', '{n} plantings', '{n} semine', '{n} plantations', '{n} Pflanzungen'],
    'cal.sumHarvest': ['{n} cosecha', '{n} harvest', '{n} raccolto', '{n} récolte', '{n} Ernte'],
    'cal.sumHarvestPlural': ['{n} cosechas', '{n} harvests', '{n} raccolti', '{n} récoltes', '{n} Ernten'],
    'cal.noMature': ['No alcanza a madurar antes del final de la temporada.', 'It cannot ripen before the end of the season.', 'Non arriva a maturare prima della fine della stagione.', 'N’arrive pas à mûrir avant la fin de la saison.', 'Reift nicht mehr vor dem Saisonende.'],
    'cal.tea': ['El arbusto de té solo da hojas los días 22-28 de cada estación; el arbusto es permanente.', 'The tea bush only gives leaves on days 22-28 of each season; the bush is permanent.', 'Il cespuglio di tè dà foglie solo nei giorni 22-28 di ogni stagione; il cespuglio è permanente.', 'Le buisson de thé ne donne des feuilles que les jours 22-28 de chaque saison ; le buisson est permanent.', 'Der Teestrauch gibt nur an Tagen 22-28 jeder Saison Blätter; der Strauch bleibt bestehen.'],
    'cal.greenhouse': ['Este cultivo no va al aire libre en el valle: invernadero, maceta o Isla Jengibre.', 'This crop cannot grow outdoors in the valley: greenhouse, pot or Ginger Island.', 'Questa coltura non va all’aperto nella valle: serra, vaso o Isola Zenzero.', 'Cette culture ne pousse pas en plein air dans la vallée : serre, pot ou île Gingembre.', 'Diese Kultur wächst nicht draußen im Tal: Gewächshaus, Topf oder Ginger Island.'],
    'cal.process': ['Con {process}: {product} a {price} por unidad ({formula}); el equipo no se cuenta.', 'With {process}: {product} at {price} per unit ({formula}); equipment is not counted.', 'Con {process}: {product} a {price} per unità ({formula}); le attrezzature non contano.', 'Avec {process} : {product} à {price} par unité ({formula}) ; le matériel ne compte pas.', 'Mit {process}: {product} zu {price} pro Einheit ({formula}); Geräte zählen nicht.'],
    'cal.regrowOne': ['Después de madurar, vuelve a dar cada {n} día sin pagar semilla otra vez.', 'After ripening, it produces again every {n} day without paying for seed again.', 'Dopo la maturazione, produce di nuovo ogni {n} giorno senza ripagare il seme.', 'Après maturation, elle produit à nouveau tous les {n} jour sans repayer de graine.', 'Nach der Reife produziert sie alle {n} Tag erneut, ohne neues Saatgut zu zahlen.'],
    'cal.regrowMany': ['Después de madurar, vuelve a dar cada {n} días sin pagar semilla otra vez.', 'After ripening, it produces again every {n} days without paying for seed again.', 'Dopo la maturazione, produce di nuovo ogni {n} giorni senza ripagare il seme.', 'Après maturation, elle produit à nouveau tous les {n} jours sans repayer de graine.', 'Nach der Reife produziert sie alle {n} Tage erneut, ohne neues Saatgut zu zahlen.'],
    'cal.replant': ['Cada cosecha deja la parcela libre: se vuelve a sembrar el mismo día.', 'Each harvest frees the plot: it is replanted the same day.', 'Ogni raccolto libera l’appezzamento: si risemina lo stesso giorno.', 'Chaque récolte libère la parcelle : elle est replantée le jour même.', 'Jede Ernte macht das Feld frei: Es wird am selben Tag neu gesät.'],
    'cal.trellis': ['Espaldera: no se puede caminar por encima.', 'Trellis: you cannot walk over it.', 'Pergola: non si può camminarci sopra.', 'Treillis : on ne peut pas marcher dessus.', 'Spalier: Man kann nicht darüber laufen.'],
    'cal.giant': ['Puede convertirse en cultivo gigante (3×3); no está en las cuentas.', 'It can become a giant crop (3×3); it is not in the maths.', 'Può diventare una coltura gigante (3×3); non è nei conti.', 'Peut devenir une culture géante (3×3) ; ce n’est pas dans les calculs.', 'Kann eine Riesenkultur (3×3) werden; nicht in der Rechnung.'],
    'cal.kicker': ['calendario de {crop}', 'calendar of {crop}', 'calendario di {crop}', 'calendrier de {crop}', 'Kalender von {crop}'],
    'cal.legendPlant': ['siembra', 'planting', 'semina', 'plantation', 'Pflanzung'],
    'cal.legendHarvest': ['cosecha', 'harvest', 'raccolto', 'récolte', 'Ernte'],
    'cal.legendOut': ['fuera del ciclo', 'outside the cycle', 'fuori dal ciclo', 'hors du cycle', 'außerhalb des Zyklus'],
    'cal.noNotes': ['Sin notas extra.', 'No extra notes.', 'Nessuna nota extra.', 'Aucune note supplémentaire.', 'Keine weiteren Notizen.'],

    /* ---------- dinámico: calendario de Mi plantación ---------- */
    'pcal.noCal': ['No hay calendario: los cultivos elegidos no se pueden sembrar en {season} día {day}.', 'No calendar: the chosen crops cannot be planted in {season} on day {day}.', 'Nessun calendario: le colture scelte non si possono seminare in {season} il giorno {day}.', 'Aucun calendrier : les cultures choisies ne peuvent pas être plantées en {season} le jour {day}.', 'Kein Kalender: Die gewählten Kulturen können in {season} an Tag {day} nicht gepflanzt werden.'],
    'pcal.summary': ['Primera: <b>{first}</b> · Última: <b>{last}</b> · {n} día con cosecha.', 'First: <b>{first}</b> · Last: <b>{last}</b> · {n} harvest day.', 'Primo: <b>{first}</b> · Ultimo: <b>{last}</b> · {n} giorno con raccolto.', 'Première : <b>{first}</b> · Dernière : <b>{last}</b> · {n} jour de récolte.', 'Erste: <b>{first}</b> · Letzte: <b>{last}</b> · {n} Erntetag.'],
    'pcal.summaryPlural': ['Primera: <b>{first}</b> · Última: <b>{last}</b> · {n} días con cosecha.', 'First: <b>{first}</b> · Last: <b>{last}</b> · {n} harvest days.', 'Primo: <b>{first}</b> · Ultimo: <b>{last}</b> · {n} giorni con raccolto.', 'Première : <b>{first}</b> · Dernière : <b>{last}</b> · {n} jours de récolte.', 'Erste: <b>{first}</b> · Letzte: <b>{last}</b> · {n} Erntetage.'],
    'pcal.none': ['Ninguno de los cultivos alcanza a madurar en este ciclo.', 'None of the crops can ripen in this cycle.', 'Nessuna coltura arriva a maturare in questo ciclo.', 'Aucune culture n’arrive à mûrir dans ce cycle.', 'Keine Kultur reift in diesem Zyklus.'],
    'pcal.crossOne': ['El calendario muestra {seasons} porque {crops} sigue creciendo al cambiar de estación.', 'The calendar shows {seasons} because {crops} keeps growing across the season change.', 'Il calendario mostra {seasons} perché {crops} continua a crescere al cambio di stagione.', 'Le calendrier montre {seasons} car {crops} continue de pousser au changement de saison.', 'Der Kalender zeigt {seasons}, weil {crops} beim Saisonwechsel weiterwächst.'],
    'pcal.crossMany': ['El calendario muestra {seasons} porque {crops} siguen creciendo al cambiar de estación.', 'The calendar shows {seasons} because {crops} keep growing across the season change.', 'Il calendario mostra {seasons} perché {crops} continuano a crescere al cambio di stagione.', 'Le calendrier montre {seasons} car {crops} continuent de pousser au changement de saison.', 'Der Kalender zeigt {seasons}, weil {crops} beim Saisonwechsel weiterwachsen.'],
    'pcal.and': [' y ', ' and ', ' e ', ' et ', ' und '],
    'pcal.tea': ['El arbusto de té solo da hojas los días 22-28 de cada estación; el arbusto es permanente.', 'The tea bush only gives leaves on days 22-28 of each season; the bush is permanent.', 'Il cespuglio di tè dà foglie solo nei giorni 22-28 di ogni stagione; il cespuglio è permanente.', 'Le buisson de thé ne donne des feuilles que les jours 22-28 de chaque saison ; le buisson est permanent.', 'Der Teestrauch gibt nur an Tagen 22-28 jeder Saison Blätter; der Strauch bleibt bestehen.'],
    'pcal.greenhouse': ['Los cultivos de invernadero no van al aire libre en el valle: invernadero, maceta o Isla Jengibre.', 'Greenhouse crops cannot grow outdoors in the valley: greenhouse, pot or Ginger Island.', 'Le colture da serra non vanno all’aperto nella valle: serra, vaso o Isola Zenzero.', 'Les cultures de serre ne poussent pas en plein air dans la vallée : serre, pot ou île Gingembre.', 'Gewächshauskulturen wachsen nicht draußen im Tal: Gewächshaus, Topf oder Ginger Island.'],
    'pcal.trellis': ['Hay espalderas: no se puede caminar por encima.', 'There are trellises: you cannot walk over them.', 'Ci sono pergolati: non si può camminarci sopra.', 'Il y a des treillis : on ne peut pas marcher dessus.', 'Es gibt Spaliere: Man kann nicht darüber laufen.'],
    'pcal.giant': ['Puede salir un cultivo gigante (3×3); no está en las cuentas.', 'A giant crop (3×3) can appear; it is not in the maths.', 'Può uscire una coltura gigante (3×3); non è nei conti.', 'Une culture géante (3×3) peut apparaître ; ce n’est pas dans les calculs.', 'Eine Riesenkultur (3×3) kann erscheinen; nicht in der Rechnung.'],
    'pcal.kicker': ['calendario de mi plantación', 'calendar of my planting', 'calendario della mia piantagione', 'calendrier de ma plantation', 'Kalender meiner Pflanzung'],
    'pcal.manyTitle': ['{n} cultivos', '{n} crops', '{n} colture', '{n} cultures', '{n} Kulturen'],
    'pcal.manySub': ['en el mismo calendario', 'in the same calendar', 'nello stesso calendario', 'dans le même calendrier', 'im selben Kalender'],
    'pcal.foot': ['La marca de siembra aparece el día que se planta; cada sprite marca un día de cosecha.', 'The planting mark appears on the day it is planted; each sprite marks a harvest day.', 'Il segno di semina appare il giorno in cui si pianta; ogni sprite segna un giorno di raccolto.', 'La marque de plantation apparaît le jour de la plantation ; chaque sprite marque un jour de récolte.', 'Die Pflanzmarke erscheint am Pflanztag; jedes Sprite markiert einen Erntetag.'],

    /* ---------- dinámico: Mi plantación ---------- */
    'plant.emptyTitle': ['Armá tu plantación.', 'Build your planting.', 'Crea la tua piantagione.', 'Composez votre plantation.', 'Stelle deine Pflanzung zusammen.'],
    'plant.emptyBody': ['Elegí el cultivo y cuántas plantas tenés. Por ejemplo: 100 fresas. La tabla compara crudo, barril y encurtidora, usa tu nivel de Farming y el fertilizante, y te dice qué conviene hacer.', 'Pick the crop and how many plants you have. For example: 100 strawberries. The table compares raw, keg and preserves jar, uses your Farming level and fertilizer, and tells you what to do.', 'Scegli la coltura e quante piante hai. Per esempio: 100 fragole. La tabella confronta crudo, barile e vaso conserve, usa il tuo livello di Farming e il fertilizzante, e ti dice cosa conviene fare.', 'Choisissez la culture et le nombre de plants. Par exemple : 100 fraises. Le tableau compare brut, fût et conserveuse, utilise votre niveau de Farming et l’engrais, et vous dit quoi faire.', 'Wähle Kultur und Pflanzenzahl. Zum Beispiel: 100 Erdbeeren. Die Tabelle vergleicht roh, Fass und Einmachglas, nutzt deine Farming-Stufe und den Dünger und sagt dir, was sich lohnt.'],
    'plant.emptySmall': ['Al cambiar la venta, el fertilizante, la estación o el día, todos los números se recalculan.', 'Changing the sale, fertilizer, season or day recalculates every number.', 'Cambiando vendita, fertilizzante, stagione o giorno, tutti i numeri si ricalcolano.', 'Changer la vente, l’engrais, la saison ou le jour recalcule tous les chiffres.', 'Änderst du Verkauf, Dünger, Saison oder Tag, werden alle Zahlen neu berechnet.'],
    'plant.stale': ['Sin cosecha con la siembra elegida: {list}. ', 'No harvest with the chosen planting: {list}. ', 'Nessun raccolto con la semina scelta: {list}. ', 'Aucune récolte avec la plantation choisie : {list}. ', 'Keine Ernte mit der gewählten Pflanzung: {list}. '],
    'plant.staleSeason': ['Ese cultivo no crece en esta estación. ', 'That crop does not grow in this season. ', 'Quella coltura non cresce in questa stagione. ', 'Cette culture ne pousse pas dans cette saison. ', 'Diese Kultur wächst in dieser Saison nicht. '],
    'plant.staleLate': ['Sembralo más temprano o cambiá la estación. ', 'Plant it earlier or change the season. ', 'Seminala prima o cambia stagione. ', 'Plantez-la plus tôt ou changez de saison. ', 'Pflanze sie früher oder wechsle die Saison. '],
    'plant.staleFix': ['Cambiá el día en la tabla o quitalo de la lista.', 'Change the day in the table or remove it from the list.', 'Cambia il giorno nella tabella o rimuovila dalla lista.', 'Changez le jour dans le tableau ou retirez-la de la liste.', 'Ändere den Tag in der Tabelle oder entferne sie aus der Liste.'],
    'plant.vNoXp': ['Esta plantación no da XP de Farming ({reason}).', 'This planting gives no Farming XP ({reason}).', 'Questa piantagione non dà XP di Farming ({reason}).', 'Cette plantation ne donne pas d’XP de Farming ({reason}).', 'Diese Pflanzung gibt keine Farming-XP ({reason}).'],
    'plant.vNoXpTea': ['las hojas de té dan 0 XP', 'tea leaves give 0 XP', 'le foglie di tè danno 0 XP', 'les feuilles de thé donnent 0 XP', 'Teeblätter geben 0 XP'],
    'plant.vNoXpCheck': ['revisá la estación', 'check the season', 'controlla la stagione', 'vérifiez la saison', 'prüfe die Saison'],
    'plant.vReached': ['Ya estás en <b>nivel {level}</b>: el objetivo de nivel {target} está cumplido. Esta plantación suma <b>{xp} XP</b> y te deja en <b>nivel {after}</b>.', 'You are already at <b>level {level}</b>: the level {target} goal is met. This planting adds <b>{xp} XP</b> and leaves you at <b>level {after}</b>.', 'Sei già al <b>livello {level}</b>: l’obiettivo del livello {target} è raggiunto. Questa piantagione aggiunge <b>{xp} XP</b> e ti lascia al <b>livello {after}</b>.', 'Vous êtes déjà au <b>niveau {level}</b> : l’objectif du niveau {target} est atteint. Cette plantation ajoute <b>{xp} XP</b> et vous laisse au <b>niveau {after}</b>.', 'Du bist schon auf <b>Stufe {level}</b>: Das Ziel Stufe {target} ist erreicht. Diese Pflanzung bringt <b>{xp} XP</b> und lässt dich auf <b>Stufe {after}</b>.'],
    'plant.vMet': ['Con esta plantación <b>llegás al nivel {target}</b>{spare}. Pasás de nivel {level} a <b>{after}</b>.', 'With this planting you <b>reach level {target}</b>{spare}. You go from level {level} to <b>{after}</b>.', 'Con questa piantagione <b>arrivi al livello {target}</b>{spare}. Passi dal livello {level} al <b>{after}</b>.', 'Avec cette plantation vous <b>atteignez le niveau {target}</b>{spare}. Vous passez du niveau {level} au <b>{after}</b>.', 'Mit dieser Pflanzung <b>erreichst du Stufe {target}</b>{spare}. Du gehst von Stufe {level} auf <b>{after}</b>.'],
    'plant.vMetSpare': [' y te sobran <b>{xp} XP</b>', ' and have <b>{xp} XP</b> to spare', ' e ti avanzano <b>{xp} XP</b>', ' et il vous reste <b>{xp} XP</b>', ' und hast <b>{xp} XP</b> übrig'],
    'plant.vRemain': ['Te faltan <b>{left} XP</b> para el nivel {target}. {change}', 'You need <b>{left} XP</b> for level {target}. {change}', 'Ti mancano <b>{left} XP</b> per il livello {target}. {change}', 'Il vous manque <b>{left} XP</b> pour le niveau {target}. {change}', 'Dir fehlen <b>{left} XP</b> für Stufe {target}. {change}'],
    'plant.vLevelUp': ['Subís de nivel {from} a <b>{to}</b>.', 'You go up from level {from} to <b>{to}</b>.', 'Sali dal livello {from} al <b>{to}</b>.', 'Vous montez du niveau {from} au <b>{to}</b>.', 'Du steigst von Stufe {from} auf <b>{to}</b>.'],
    'plant.vSame': ['Seguís en nivel {level}.', 'You stay at level {level}.', 'Resti al livello {level}.', 'Vous restez au niveau {level}.', 'Du bleibst auf Stufe {level}.'],
    'plant.bestNone': ['No hay cosecha que comparar en esta estación y día.', 'No harvest to compare in this season and day.', 'Nessun raccolto da confrontare in questa stagione e giorno.', 'Aucune récolte à comparer dans cette saison et ce jour.', 'Keine Ernte zum Vergleichen in dieser Saison und an diesem Tag.'],
    'plant.bestRaw': ['El crudo ya es lo más rentable.', 'Raw is already the most profitable.', 'Il crudo è già il più redditizio.', 'Le brut est déjà le plus rentable.', 'Roh ist bereits am profitabelsten.'],
    'plant.bestGain': ['Gana <b>{gap}</b> frente a vender crudo.', 'It earns <b>{gap}</b> more than selling raw.', 'Guadagna <b>{gap}</b> rispetto a vendere crudo.', 'Gagne <b>{gap}</b> de plus que la vente brute.', 'Bringt <b>{gap}</b> mehr als Rohverkauf.'],
    'plant.bestOne': ['Lo mejor: <b>{dest}</b> para {crop}. {extra}', 'Best: <b>{dest}</b> for {crop}. {extra}', 'Il migliore: <b>{dest}</b> per {crop}. {extra}', 'Le meilleur : <b>{dest}</b> pour {crop}. {extra}', 'Am besten: <b>{dest}</b> für {crop}. {extra}'],
    'plant.bestList': ['Lo mejor por cultivo: {list}.', 'Best per crop: {list}.', 'Il migliore per coltura: {list}.', 'Le meilleur par culture : {list}.', 'Am besten pro Kultur: {list}.'],
    'plant.bestFor': ['{dest} para <b>{crop}</b>', '{dest} for <b>{crop}</b>', '{dest} per <b>{crop}</b>', '{dest} pour <b>{crop}</b>', '{dest} für <b>{crop}</b>'],
    'plant.bestForced': ['Elegiste <b>{mode}</b> para todo, pero {crops} va crudo porque no se puede procesar.{gap}', 'You chose <b>{mode}</b> for everything, but {crops} stays raw because it cannot be processed.{gap}', 'Hai scelto <b>{mode}</b> per tutto, ma {crops} resta crudo perché non si può lavorare.{gap}', 'Vous avez choisi <b>{mode}</b> pour tout, mais {crops} reste brut car il ne peut pas être transformé.{gap}', 'Du hast <b>{mode}</b> für alles gewählt, aber {crops} bleibt roh, weil es nicht verarbeitet werden kann.{gap}'],
    'plant.bestForcedGap': [' Aun así dejás <b>{gap}</b> sobre la mesa.', ' You still leave <b>{gap}</b> on the table.', ' Lasci comunque <b>{gap}</b> sul tavolo.', ' Vous laissez quand même <b>{gap}</b> sur la table.', ' Du lässt trotzdem <b>{gap}</b> liegen.'],
    'plant.bestAll': ['Elegiste <b>{mode}</b> para todo. {gap}', 'You chose <b>{mode}</b> for everything. {gap}', 'Hai scelto <b>{mode}</b> per tutto. {gap}', 'Vous avez choisi <b>{mode}</b> pour tout. {gap}', 'Du hast <b>{mode}</b> für alles gewählt. {gap}'],
    'plant.bestAllGap': ['Dejás <b>{gap}</b> sobre la mesa: el mejor destino daría {best}.', 'You leave <b>{gap}</b> on the table: the best destination would give {best}.', 'Lasci <b>{gap}</b> sul tavolo: la destinazione migliore darebbe {best}.', 'Vous laissez <b>{gap}</b> sur la table : la meilleure destination donnerait {best}.', 'Du lässt <b>{gap}</b> liegen: Das beste Ziel würde {best} bringen.'],
    'plant.bestAllSame': ['Coincide con el mejor destino.', 'It matches the best destination.', 'Coincide con la destinazione migliore.', 'Cela correspond à la meilleure destination.', 'Es entspricht dem besten Ziel.'],
    'plant.qualityKicker': ['calidad de la venta cruda', 'raw sale quality', 'qualità della vendita cruda', 'qualité de la vente brute', 'Qualität des Rohverkaufs'],
    'plant.qualityHead': ['Nv {lvl} · {fert}', 'Lv {lvl} · {fert}', 'Liv {lvl} · {fert}', 'Niv {lvl} · {fert}', 'St. {lvl} · {fert}'],
    'plant.qualityNone': ['Sin fertilizante el crudo usa el precio base, como las tablas de la wiki. Elegí básico, calidad o delujo para sumar estrellas.', 'Without fertilizer raw uses the base price, like the wiki tables. Pick basic, quality or deluxe to add stars.', 'Senza fertilizzante il crudo usa il prezzo base, come le tabelle della wiki. Scegli base, qualità o deluxe per aggiungere stelle.', 'Sans engrais, le brut utilise le prix de base, comme les tableaux du wiki. Choisissez base, qualité ou de luxe pour ajouter des étoiles.', 'Ohne Dünger nutzt Roh den Grundpreis, wie die Wiki-Tabellen. Wähle Basis, Qualität oder Deluxe für Sterne.'],
    'plant.qualityWith': ['Venta media del crudo ×{avg}. El barril y la encurtidora usan el precio base: no les afecta la calidad, pero el fertilizante se paga igual.', 'Average raw sale ×{avg}. Keg and preserves jar use the base price: quality does not affect them, but fertilizer is still paid.', 'Vendita media del crudo ×{avg}. Barile e vaso conserve usano il prezzo base: la qualità non li tocca, ma il fertilizzante si paga lo stesso.', 'Vente brute moyenne ×{avg}. Le fût et la conserveuse utilisent le prix de base : la qualité ne les affecte pas, mais l’engrais est payé quand même.', 'Durchschnittlicher Rohverkauf ×{avg}. Fass und Einmachglas nutzen den Grundpreis: Qualität wirkt nicht, Dünger wird trotzdem bezahlt.'],
    'quality.normal': ['normal', 'normal', 'normale', 'normal', 'normal'],
    'quality.silver': ['plata', 'silver', 'argento', 'argent', 'Silber'],
    'quality.gold': ['oro', 'gold', 'oro', 'or', 'Gold'],
    'quality.iridium': ['iridio', 'iridium', 'iridio', 'iridium', 'Iridium'],
    'plant.plantsCol': ['Plantas', 'Plants', 'Piante', 'Plants', 'Pflanzen'],
    'plant.dayCol': ['Día', 'Day', 'Giorno', 'Jour', 'Tag'],
    'plant.harvestsCol': ['Cosechas', 'Harvests', 'Raccolti', 'Récoltes', 'Ernten'],
    'plant.jarShort': ['Encurt.', 'Preserves', 'Conserve', 'Conserv.', 'Einmach.'],
    'plant.bestCol': ['Mejor', 'Best', 'Migliore', 'Meilleur', 'Beste'],
    'plant.destCol': ['Destino', 'Destination', 'Destinazione', 'Destination', 'Ziel'],
    'plant.xpCol': ['XP', 'XP', 'XP', 'XP', 'XP'],
    'plant.naTitle': ['{crop} no se puede procesar así', '{crop} cannot be processed this way', '{crop} non si può lavorare così', '{crop} ne peut pas être transformé ainsi', '{crop} kann so nicht verarbeitet werden'],
    'plant.noHarvest': ['sin cosecha', 'no harvest', 'senza raccolto', 'sans récolte', 'keine Ernte'],
    'plant.bestPrefix': ['mejor: {dest}', 'best: {dest}', 'migliore: {dest}', 'meilleur : {dest}', 'beste: {dest}'],
    'plant.notProcessed': ['no se procesa', 'not processed', 'non si lavora', 'non transformé', 'nicht verarbeitet'],
    'plant.summaryKicker': ['{n} plantas · {mode}', '{n} plants · {mode}', '{n} piante · {mode}', '{n} plants · {mode}', '{n} Pflanzen · {mode}'],
    'plant.bestDest': ['mejor destino', 'best destination', 'destinazione migliore', 'meilleure destination', 'bestes Ziel'],
    'plant.profit': ['ganancia', 'profit', 'profitto', 'profit', 'Gewinn'],
    'plant.revenue': ['Ingresos', 'Revenue', 'Ricavi', 'Revenus', 'Erlös'],
    'plant.cost': ['Coste', 'Cost', 'Costo', 'Coût', 'Kosten'],
    'plant.xpTotal': ['XP total', 'Total XP', 'XP totali', 'XP total', 'XP gesamt'],
    'plant.harvests': ['Cosechas', 'Harvests', 'Raccolti', 'Récoltes', 'Ernten'],
    'plant.range': ['Con estas plantas cosechás entre <b>{first}</b> y <b>{last}</b>, contando todos los rebrotes. El coste ya incluye {cost}.', 'With these plants you harvest between <b>{first}</b> and <b>{last}</b>, counting all regrowth. The cost already includes {cost}.', 'Con queste piante raccogli tra <b>{first}</b> e <b>{last}</b>, contando tutte le ricrescite. Il costo include già {cost}.', 'Avec ces plants vous récoltez entre <b>{first}</b> et <b>{last}</b>, en comptant toutes les repousses. Le coût inclut déjà {cost}.', 'Mit diesen Pflanzen erntest du zwischen <b>{first}</b> und <b>{last}</b>, alle Nachwüchse gezählt. Die Kosten enthalten bereits {cost}.'],
    'plant.costFert': ['el <b>{fert}</b>', 'the <b>{fert}</b>', 'il <b>{fert}</b>', 'l’<b>{fert}</b>', 'den <b>{fert}</b>'],
    'plant.costSeeds': ['las semillas', 'the seeds', 'i semi', 'les graines', 'das Saatgut'],
    'plant.totalRevenue': ['Total ingresos', 'Total revenue', 'Ricavi totali', 'Revenus totaux', 'Gesamterlös'],
    'plant.foot': ['El crudo usa las probabilidades de arriba; el barril y la encurtidora usan el precio base. El coste es el mismo para los tres destinos, así que la columna con más oro también es la de más ganancia. No descuento el coste ni el tiempo del equipo: el oro procesado es una cota superior. La XP no cambia según el destino.', 'Raw uses the chances above; keg and preserves jar use the base price. Cost is the same for all three destinations, so the column with the most gold is also the most profitable. I do not deduct equipment cost or time: processed gold is an upper bound. XP does not change with destination.', 'Il crudo usa le probabilità sopra; barile e vaso conserve usano il prezzo base. Il costo è uguale per le tre destinazioni, quindi la colonna con più oro è anche la più redditizia. Non sottraggo costo né tempo delle attrezzature: l’oro lavorato è un limite superiore. Gli XP non cambiano con la destinazione.', 'Le brut utilise les probabilités ci-dessus ; le fût et la conserveuse utilisent le prix de base. Le coût est le même pour les trois destinations, donc la colonne avec le plus d’or est aussi la plus rentable. Je ne déduis ni coût ni temps du matériel : l’or transformé est une borne haute. L’XP ne change pas selon la destination.', 'Roh nutzt die Chancen oben; Fass und Einmachglas nutzen den Grundpreis. Die Kosten sind bei allen drei Zielen gleich, also ist die Spalte mit dem meisten Gold auch die profitabelste. Ich ziehe weder Gerätekosten noch -zeit ab: Verarbeitetes Gold ist eine Obergrenze. XP ändert sich nicht mit dem Ziel.'],
    'plant.jarTitle': ['Precio de encurtidora, sin coste de equipo', 'Preserves jar price, no equipment cost', 'Prezzo del vaso conserve, senza costo attrezzature', 'Prix de la conserveuse, sans coût du matériel', 'Einmachglas-Preis, ohne Gerätekosten'],
    'plant.rawTitle': ['Con la calidad esperada del fertilizante', 'With the fertilizer’s expected quality', 'Con la qualità attesa del fertilizzante', 'Avec la qualité attendue de l’engrais', 'Mit der erwarteten Düngerqualität'],
    'plant.kegTitle': ['Precio de barril, sin coste de equipo', 'Keg price, no equipment cost', 'Prezzo del barile, senza costo attrezzature', 'Prix du fût, sans coût du matériel', 'Fass-Preis, ohne Gerätekosten'],

    /* ---------- dinámico: nivel / XP ---------- */
    'xp.pickCrop': ['Elegí un cultivo para ver su XP.', 'Pick a crop to see its XP.', 'Scegli una coltura per vedere gli XP.', 'Choisissez une culture pour voir son XP.', 'Wähle eine Kultur für die XP.'],
    'xp.noCrop': ['Sin cultivo seleccionado.', 'No crop selected.', 'Nessuna coltura selezionata.', 'Aucune culture sélectionnée.', 'Keine Kultur ausgewählt.'],
    'xp.reachedLead': ['Ya estás en <b>nivel {level}</b>: el objetivo <b>nivel {target}</b> está cumplido. La curva queda como referencia.', 'You are already at <b>level {level}</b>: the <b>level {target}</b> goal is met. The curve stays as a reference.', 'Sei già al <b>livello {level}</b>: l’obiettivo <b>livello {target}</b> è raggiunto. La curva resta come riferimento.', 'Vous êtes déjà au <b>niveau {level}</b> : l’objectif <b>niveau {target}</b> est atteint. La courbe reste comme référence.', 'Du bist schon auf <b>Stufe {level}</b>: Das Ziel <b>Stufe {target}</b> ist erreicht. Die Kurve bleibt als Referenz.'],
    'xp.todayLead': ['Hoy estás en <b>nivel {level}</b>{next}.', 'Today you are at <b>level {level}</b>{next}.', 'Oggi sei al <b>livello {level}</b>{next}.', 'Aujourd’hui vous êtes au <b>niveau {level}</b>{next}.', 'Heute bist du auf <b>Stufe {level}</b>{next}.'],
    'xp.nextThreshold': ['; el siguiente umbral es <b>{xp} XP</b>', '; the next threshold is <b>{xp} XP</b>', '; la soglia successiva è <b>{xp} XP</b>', ' ; le prochain seuil est <b>{xp} XP</b>', '; die nächste Schwelle ist <b>{xp} XP</b>'],
    'xp.perTile': ['XP por parcela', 'XP per plot', 'XP per appezzamento', 'XP par parcelle', 'XP pro Feld'],
    'xp.tilesFor': ['parcelas para Nv {n}', 'plots for Lv {n}', 'appezzamenti per Liv {n}', 'parcelles pour Niv {n}', 'Felder für St. {n}'],
    'xp.seasonsWith': ['temporadas con {n}', 'seasons with {n}', 'stagioni con {n}', 'saisons avec {n}', 'Saisons mit {n}'],
    'xp.withLand': ['Con <b>{land} parcelas</b> de <b>{crop}</b> esta temporada: <b>{xp} XP</b>. {after}', 'With <b>{land} plots</b> of <b>{crop}</b> this season: <b>{xp} XP</b>. {after}', 'Con <b>{land} appezzamenti</b> di <b>{crop}</b> in questa stagione: <b>{xp} XP</b>. {after}', 'Avec <b>{land} parcelles</b> de <b>{crop}</b> cette saison : <b>{xp} XP</b>. {after}', 'Mit <b>{land} Feldern</b> <b>{crop}</b> in dieser Saison: <b>{xp} XP</b>. {after}'],
    'xp.enough': ['Alcanza para el nivel {n}.', 'Enough for level {n}.', 'Basta per il livello {n}.', 'Suffisant pour le niveau {n}.', 'Reicht für Stufe {n}.'],
    'xp.leftAfter': ['Después quedarían <b>{xp} XP</b> para el nivel {n}.', 'After that, <b>{xp} XP</b> would remain for level {n}.', 'Dopo resterebbero <b>{xp} XP</b> per il livello {n}.', 'Il resterait ensuite <b>{xp} XP</b> pour le niveau {n}.', 'Danach blieben <b>{xp} XP</b> für Stufe {n}.'],
    'xp.noXpCrop': ['Este cultivo no da XP de Farming{tea}.', 'This crop gives no Farming XP{tea}.', 'Questa coltura non dà XP di Farming{tea}.', 'Cette culture ne donne pas d’XP de Farming{tea}.', 'Diese Kultur gibt keine Farming-XP{tea}.'],
    'xp.teaZero': [' (las hojas de té dan 0 XP)', ' (tea leaves give 0 XP)', ' (le foglie di tè danno 0 XP)', ' (les feuilles de thé donnent 0 XP)', ' (Teeblätter geben 0 XP)'],
    'xp.optimal': ['El plan óptimo de XP (LP 2) da <b>{xp} XP</b> con la misma tierra. {reach}', 'The optimal XP plan (LP 2) gives <b>{xp} XP</b> on the same land. {reach}', 'Il piano ottimale di XP (LP 2) dà <b>{xp} XP</b> con la stessa terra. {reach}', 'Le plan d’XP optimal (LP 2) donne <b>{xp} XP</b> sur la même terre. {reach}', 'Der optimale XP-Plan (LP 2) gibt <b>{xp} XP</b> auf demselben Land. {reach}'],
    'xp.optimalReach': ['Ese plan sí llega al nivel {n}.', 'That plan does reach level {n}.', 'Quel piano arriva davvero al livello {n}.', 'Ce plan atteint bien le niveau {n}.', 'Dieser Plan erreicht Stufe {n}.'],
    'xp.optimalMiss': ['Le faltarían <b>{xp} XP</b>.', 'It would still need <b>{xp} XP</b>.', 'Mancherebbero <b>{xp} XP</b>.', 'Il manquerait <b>{xp} XP</b>.', 'Es fehlten <b>{xp} XP</b>.'],
    'xp.optimalLocked': [' El plan óptimo solo incluye cultivos comprables hoy; {crop} no entra si está bloqueado por día o año.', ' The optimal plan only includes crops buyable today; {crop} is out if blocked by day or year.', ' Il piano ottimale include solo colture acquistabili oggi; {crop} resta fuori se bloccata da giorno o anno.', ' Le plan optimal n’inclut que les cultures achetables aujourd’hui ; {crop} en est exclue si bloquée par jour ou année.', ' Der optimale Plan enthält nur heute kaufbare Kulturen; {crop} fehlt, wenn durch Tag oder Jahr gesperrt.'],
    'xp.eachHarvest': ['Cada cosecha da <b>{n} XP</b>{harvests}', 'Each harvest gives <b>{n} XP</b>{harvests}', 'Ogni raccolto dà <b>{n} XP</b>{harvests}', 'Chaque récolte donne <b>{n} XP</b>{harvests}', 'Jede Ernte gibt <b>{n} XP</b>{harvests}'],
    'xp.harvestsPerTile': [' · {n} cosecha por parcela', ' · {n} harvest per plot', ' · {n} raccolto per appezzamento', ' · {n} récolte par parcelle', ' · {n} Ernte pro Feld'],
    'xp.harvestsPerTilePlural': [' · {n} cosechas por parcela', ' · {n} harvests per plot', ' · {n} raccolti per appezzamento', ' · {n} récoltes par parcelle', ' · {n} Ernten pro Feld'],
    'xp.procNoXp': ['Procesar en barril o encurtidora no cambia la XP: se gana al cosechar.', 'Processing in a keg or preserves jar does not change XP: it is earned on harvest.', 'Lavorare in barile o vaso conserve non cambia gli XP: si guadagnano raccogliendo.', 'Transformer en fût ou conserveuse ne change pas l’XP : elle se gagne à la récolte.', 'Verarbeiten in Fass oder Einmachglas ändert die XP nicht: Sie kommt bei der Ernte.'],
    'xp.noXpCycle': ['{crop} no da XP de Farming en este ciclo. Probá otro cultivo o mirá la tabla.', '{crop} gives no Farming XP in this cycle. Try another crop or check the table.', '{crop} non dà XP di Farming in questo ciclo. Prova un’altra coltura o guarda la tabella.', '{crop} ne donne pas d’XP de Farming dans ce cycle. Essayez une autre culture ou le tableau.', '{crop} gibt in diesem Zyklus keine Farming-XP. Probiere eine andere Kultur oder die Tabelle.'],
    'xp.hoy': ['hoy · {xp}', 'today · {xp}', 'oggi · {xp}', 'aujourd’hui · {xp}', 'heute · {xp}'],
    'xp.levelCross': ['nivel {n} · {date}', 'level {n} · {date}', 'livello {n} · {date}', 'niveau {n} · {date}', 'Stufe {n} · {date}'],
    'xp.legendLand': ['{n} parcela de {crop}', '{n} plot of {crop}', '{n} appezzamento di {crop}', '{n} parcelle de {crop}', '{n} Feld {crop}'],
    'xp.legendLandPlural': ['{n} parcelas de {crop}', '{n} plots of {crop}', '{n} appezzamenti di {crop}', '{n} parcelles de {crop}', '{n} Felder {crop}'],
    'xp.legendOptimal': ['plan óptimo de XP (LP 2)', 'optimal XP plan (LP 2)', 'piano ottimale di XP (LP 2)', 'plan d’XP optimal (LP 2)', 'optimaler XP-Plan (LP 2)'],
    'xp.fallbackNote': ['La XP se gana al cosechar, no al vender: el barril y la encurtidora no la cambian. La línea rosa repite el cultivo elegido en toda tu tierra; la lila es el reparto óptimo de XP de la LP 2. Ambas arrancan en tu XP actual y no cuentan otras fuentes de XP.', 'XP is earned on harvest, not on sale: keg and preserves jar do not change it. The pink line repeats the chosen crop on all your land; the lilac one is the optimal XP split from LP 2. Both start at your current XP and ignore other XP sources.', 'Gli XP si guadagnano raccogliendo, non vendendo: barile e vaso conserve non li cambiano. La linea rosa ripete la coltura scelta su tutta la terra; quella lilla è la ripartizione ottimale di XP della LP 2. Entrambe partono dai tuoi XP attuali e ignorano altre fonti.', 'L’XP se gagne à la récolte, pas à la vente : le fût et la conserveuse ne la changent pas. La ligne rose répète la culture choisie sur toute votre terre ; la lilas est la répartition d’XP optimale de la LP 2. Les deux partent de votre XP actuelle et ignorent les autres sources.', 'XP gibt es bei der Ernte, nicht beim Verkauf: Fass und Einmachglas ändern sie nicht. Die rosa Linie wiederholt die gewählte Kultur auf deinem ganzen Land; die lila ist die optimale XP-Verteilung aus LP 2. Beide starten bei deiner aktuellen XP und ignorieren andere Quellen.'],
    'xp.pvNoXp': ['Tu plantación no da XP de Farming en este ciclo{tea}. Revisá la estación y el día de siembra.', 'Your planting gives no Farming XP in this cycle{tea}. Check the season and planting day.', 'La tua piantagione non dà XP di Farming in questo ciclo{tea}. Controlla stagione e giorno di semina.', 'Votre plantation ne donne pas d’XP de Farming dans ce cycle{tea}. Vérifiez la saison et le jour de plantation.', 'Deine Pflanzung gibt in diesem Zyklus keine Farming-XP{tea}. Prüfe Saison und Pflanztag.'],
    'xp.pvReached': ['Ya estás en <b>nivel {level}</b>: el objetivo de nivel {target} está cumplido. Tu plantación suma <b>{xp} XP</b> y te deja en <b>nivel {after}</b>.', 'You are already at <b>level {level}</b>: the level {target} goal is met. Your planting adds <b>{xp} XP</b> and leaves you at <b>level {after}</b>.', 'Sei già al <b>livello {level}</b>: l’obiettivo del livello {target} è raggiunto. La tua piantagione aggiunge <b>{xp} XP</b> e ti lascia al <b>livello {after}</b>.', 'Vous êtes déjà au <b>niveau {level}</b> : l’objectif du niveau {target} est atteint. Votre plantation ajoute <b>{xp} XP</b> et vous laisse au <b>niveau {after}</b>.', 'Du bist schon auf <b>Stufe {level}</b>: Das Ziel Stufe {target} ist erreicht. Deine Pflanzung bringt <b>{xp} XP</b> und lässt dich auf <b>Stufe {after}</b>.'],
    'xp.pvMet': ['Con tu plantación <b>llegás al nivel {target}</b>{spare}. Pasás de nivel {level} a <b>{after}</b>.', 'With your planting you <b>reach level {target}</b>{spare}. You go from level {level} to <b>{after}</b>.', 'Con la tua piantagione <b>arrivi al livello {target}</b>{spare}. Passi dal livello {level} al <b>{after}</b>.', 'Avec votre plantation vous <b>atteignez le niveau {target}</b>{spare}. Vous passez du niveau {level} au <b>{after}</b>.', 'Mit deiner Pflanzung <b>erreichst du Stufe {target}</b>{spare}. Du gehst von Stufe {level} auf <b>{after}</b>.'],
    'xp.pvSpare': [' y te sobran <b>{xp} XP</b>', ' and have <b>{xp} XP</b> to spare', ' e ti avanzano <b>{xp} XP</b>', ' et il vous reste <b>{xp} XP</b>', ' und hast <b>{xp} XP</b> übrig'],
    'xp.pvRemain': ['Tu plantación suma <b>{xp} XP</b>: pasás de nivel {level} a <b>{after}</b>. Te faltan <b>{left} XP</b> para el nivel {target}.', 'Your planting adds <b>{xp} XP</b>: you go from level {level} to <b>{after}</b>. You still need <b>{left} XP</b> for level {target}.', 'La tua piantagione aggiunge <b>{xp} XP</b>: passi dal livello {level} al <b>{after}</b>. Ti mancano <b>{left} XP</b> per il livello {target}.', 'Votre plantation ajoute <b>{xp} XP</b> : vous passez du niveau {level} au <b>{after}</b>. Il vous manque <b>{left} XP</b> pour le niveau {target}.', 'Deine Pflanzung bringt <b>{xp} XP</b>: Du gehst von Stufe {level} auf <b>{after}</b>. Dir fehlen noch <b>{left} XP</b> für Stufe {target}.'],
    'xp.countsCrops': ['Cuenta las cosechas de <b>{n} cultivo</b> con su día de siembra{cross}. Si cambiás plantas, días o cultivos en <b>Mi plantación</b>, esta gráfica y el nivel de llegada se actualizan.', 'It counts the harvests of <b>{n} crop</b> with its planting day{cross}. If you change plants, days or crops in <b>My planting</b>, this chart and the arrival level update.', 'Conta i raccolti di <b>{n} coltura</b> con il suo giorno di semina{cross}. Se cambi piante, giorni o colture in <b>La mia piantagione</b>, questo grafico e il livello di arrivo si aggiornano.', 'Il compte les récoltes de <b>{n} culture</b> avec son jour de plantation{cross}. Si vous changez plants, jours ou cultures dans <b>Ma plantation</b>, ce graphique et le niveau d’arrivée se mettent à jour.', 'Es zählt die Ernten von <b>{n} Kultur</b> mit ihrem Pflanztag{cross}. Änderst du Pflanzen, Tage oder Kulturen in <b>Meine Pflanzung</b>, aktualisieren sich Diagramm und Endstufe.'],
    'xp.countsCropsPlural': ['Cuenta las cosechas de <b>{n} cultivos</b> con su día de siembra{cross}. Si cambiás plantas, días o cultivos en <b>Mi plantación</b>, esta gráfica y el nivel de llegada se actualizan.', 'It counts the harvests of <b>{n} crops</b> with their planting days{cross}. If you change plants, days or crops in <b>My planting</b>, this chart and the arrival level update.', 'Conta i raccolti di <b>{n} colture</b> con il loro giorno di semina{cross}. Se cambi piante, giorni o colture in <b>La mia piantagione</b>, questo grafico e il livello di arrivo si aggiornano.', 'Il compte les récoltes de <b>{n} cultures</b> avec leur jour de plantation{cross}. Si vous changez plants, jours ou cultures dans <b>Ma plantation</b>, ce graphique et le niveau d’arrivée se mettent à jour.', 'Es zählt die Ernten von <b>{n} Kulturen</b> mit ihren Pflanztagen{cross}. Änderst du Pflanzen, Tage oder Kulturen in <b>Meine Pflanzung</b>, aktualisieren sich Diagramm und Endstufe.'],
    'xp.crossSeason': [' y cruza de estación', ' and crosses seasons', ' e attraversa le stagioni', ' et traverse les saisons', ' und überschreitet Saisons'],
    'xp.noHarvests': ['No hay cosechas con la estación y los días elegidos.', 'No harvests with the chosen season and days.', 'Nessun raccolto con la stagione e i giorni scelti.', 'Aucune récolte avec la saison et les jours choisis.', 'Keine Ernten mit der gewählten Saison und den Tagen.'],
    'xp.plantingNote': ['La XP se gana al cosechar, no al vender: el barril y la encurtidora no la cambian. Procesar solo afecta el oro. La gráfica arranca en tu XP actual y suma todas las cosechas de la plantación.', 'XP is earned on harvest, not on sale: keg and preserves jar do not change it. Processing only affects gold. The chart starts at your current XP and adds every harvest in the planting.', 'Gli XP si guadagnano raccogliendo, non vendendo: barile e vaso conserve non li cambiano. La lavorazione tocca solo l’oro. Il grafico parte dai tuoi XP attuali e somma tutti i raccolti della piantagione.', 'L’XP se gagne à la récolte, pas à la vente : le fût et la conserveuse ne la changent pas. La transformation n’affecte que l’or. Le graphique part de votre XP actuelle et additionne toutes les récoltes de la plantation.', 'XP gibt es bei der Ernte, nicht beim Verkauf: Fass und Einmachglas ändern sie nicht. Verarbeitung betrifft nur Gold. Das Diagramm startet bei deiner aktuellen XP und summiert alle Ernten der Pflanzung.'],
    'xp.plantingEmpty': ['Tu plantación no tiene cosechas que den XP con la estación y los días elegidos. Cambiá el día de siembra o la estación.', 'Your planting has no XP-giving harvests with the chosen season and days. Change the planting day or the season.', 'La tua piantagione non ha raccolti che diano XP con la stagione e i giorni scelti. Cambia il giorno di semina o la stagione.', 'Votre plantation n’a aucune récolte donnant de l’XP avec la saison et les jours choisis. Changez le jour de plantation ou la saison.', 'Deine Pflanzung hat mit der gewählten Saison und den Tagen keine XP-Ernten. Ändere den Pflanztag oder die Saison.'],

    /* ---------- dinámico: LP ---------- */
    'lp.noSeeds': ['No hay semillas comprables hoy.', 'No seeds can be bought today.', 'Oggi non ci sono semi acquistabili.', 'Aucune graine achetable aujourd’hui.', 'Heute ist kein Saatgut kaufbar.'],
    'lp.onlyLimited': ['La única opción es de fuente limitada; activá “Semillas limitadas” para incluirla (con coste 0).', 'The only option is from a limited source; enable “Limited seeds” to include it (at cost 0).', 'L’unica opzione è da fonte limitata; attiva “Semi limitati” per includerla (a costo 0).', 'La seule option vient d’une source limitée ; activez « Graines limitées » pour l’inclure (à coût 0).', 'Die einzige Option ist begrenzt; aktiviere „Begrenztes Saatgut“, um sie einzubeziehen (Kosten 0).'],
    'lp.noneMature': ['Ningún cultivo alcanza a cosechar antes del final de la temporada.', 'No crop reaches harvest before the end of the season.', 'Nessuna coltura arriva al raccolto prima della fine della stagione.', 'Aucune culture n’atteint la récolte avant la fin de la saison.', 'Keine Kultur schafft die Ernte vor dem Saisonende.'],
    'lp.optimizerOnly': ['El optimizador solo reparte parcelas entre semillas que podés comprar con oro. Las semillas raras quedan fuera para no recomendarte compras imposibles.', 'The optimizer only splits plots among seeds you can buy with gold. Rare seeds stay out so it never recommends impossible purchases.', 'L’ottimizzatore divide gli appezzamenti solo tra semi acquistabili con oro. I semi rari restano fuori per non consigliare acquisti impossibili.', 'L’optimiseur ne répartit les parcelles qu’entre les graines achetables avec de l’or. Les graines rares restent dehors pour éviter les achats impossibles.', 'Der Optimierer verteilt Felder nur auf mit Gold kaufbares Saatgut. Seltenes Saatgut bleibt draußen, damit keine unmöglichen Käufe empfohlen werden.'],
    'lp.limitedWarn': ['Estás incluyendo semillas limitadas. Las que no se compran con oro entran con coste 0: el resultado es una <b>cota superior</b>, no una recomendación de compra.', 'You are including limited seeds. Those not bought with gold enter at cost 0: the result is an <b>upper bound</b>, not a buying recommendation.', 'Stai includendo semi limitati. Quelli non acquistabili con oro entrano a costo 0: il risultato è un <b>limite superiore</b>, non un consiglio d’acquisto.', 'Vous incluez des graines limitées. Celles non achetées avec de l’or entrent à coût 0 : le résultat est une <b>borne haute</b>, pas une recommandation d’achat.', 'Du beziehst begrenztes Saatgut ein. Nicht mit Gold kaufbares zählt mit Kosten 0: Das Ergebnis ist eine <b>Obergrenze</b>, keine Kaufempfehlung.'],
    'lp.intro': ['Variables <b>x<sub>i</sub></b> = parcelas del cultivo <b>i</b>. Restricciones: tierra disponible y oro para <b>semillas + fertilizante</b>. El plan entero redondea la LP hacia abajo y rellena con el mejor cultivo que quepa.', 'Variables <b>x<sub>i</sub></b> = plots of crop <b>i</b>. Constraints: available land and gold for <b>seeds + fertilizer</b>. The integer plan rounds the LP down and fills with the best crop that fits.', 'Variabili <b>x<sub>i</sub></b> = appezzamenti della coltura <b>i</b>. Vincoli: terra disponibile e oro per <b>semi + fertilizzante</b>. Il piano intero arrotonda la LP per difetto e riempie con la coltura migliore che entra.', 'Variables <b>x<sub>i</sub></b> = parcelles de la culture <b>i</b>. Contraintes : terre disponible et or pour <b>graines + engrais</b>. Le plan entier arrondit la LP vers le bas et complète avec la meilleure culture qui tient.', 'Variablen <b>x<sub>i</sub></b> = Felder der Kultur <b>i</b>. Nebenbedingungen: verfügbares Land und Gold für <b>Saatgut + Dünger</b>. Der ganzzahlige Plan rundet die LP ab und füllt mit der besten passenden Kultur.'],
    'lp.procInProfit': [' La ganancia incluye <b>{process}</b>; no descuenta el coste ni el tiempo del equipo.', ' Profit includes <b>{process}</b>; it does not deduct equipment cost or time.', ' Il profitto include <b>{process}</b>; non sottrae costo né tempo delle attrezzature.', ' Le profit inclut <b>{process}</b> ; il ne déduit ni coût ni temps du matériel.', ' Der Gewinn enthält <b>{process}</b>; Gerätekosten und -zeit werden nicht abgezogen.'],
    'lp.fertQuality': [' El oro usa la calidad esperada del <b>{fert}</b> a Nv {lvl}.', ' Gold uses the expected quality of <b>{fert}</b> at Lv {lvl}.', ' L’oro usa la qualità attesa del <b>{fert}</b> al Liv {lvl}.', ' L’or utilise la qualité attendue de <b>{fert}</b> au Niv {lvl}.', ' Gold nutzt die erwartete Qualität von <b>{fert}</b> auf St. {lvl}.'],
    'lp.fertProcess': [' El fertilizante suma coste, pero el procesado ignora la calidad.', ' Fertilizer adds cost, but processing ignores quality.', ' Il fertilizzante aggiunge costo, ma la lavorazione ignora la qualità.', ' L’engrais ajoute du coût, mais la transformation ignore la qualité.', ' Dünger kostet extra, aber Verarbeitung ignoriert die Qualität.'],
    'lp.maxGold': ['Maximizar oro', 'Maximise gold', 'Massimizzare oro', 'Maximiser l’or', 'Gold maximieren'],
    'lp.maxXp': ['Maximizar XP', 'Maximise XP', 'Massimizzare XP', 'Maximiser l’XP', 'XP maximieren'],
    'lp.noneGold': ['Ningún cultivo disponible da ganancia positiva hoy con estas restricciones.', 'No available crop gives positive profit today under these constraints.', 'Nessuna coltura disponibile dà profitto positivo oggi con questi vincoli.', 'Aucune culture disponible ne donne de profit positif aujourd’hui avec ces contraintes.', 'Keine verfügbare Kultur bringt heute unter diesen Bedingungen positiven Gewinn.'],
    'lp.noneXp': ['Ningún cultivo disponible da XP hoy con estas restricciones.', 'No available crop gives XP today under these constraints.', 'Nessuna coltura disponibile dà XP oggi con questi vincoli.', 'Aucune culture disponible ne donne d’XP aujourd’hui avec ces contraintes.', 'Keine verfügbare Kultur gibt heute unter diesen Bedingungen XP.'],
    'lp.noPick': ['La LP no elige parcelas: el presupuesto no alcanza para una semilla rentable.', 'The LP picks no plots: the budget cannot afford a profitable seed.', 'La LP non sceglie appezzamenti: il budget non basta per un seme redditizio.', 'La LP ne choisit aucune parcelle : le budget ne suffit pas pour une graine rentable.', 'Die LP wählt keine Felder: Das Budget reicht nicht für profitables Saatgut.'],
    'lp.tiles': ['{n} parcelas', '{n} plots', '{n} appezzamenti', '{n} parcelles', '{n} Felder'],
    'lp.xpTotal': ['XP total', 'total XP', 'XP totali', 'XP total', 'XP gesamt'],
    'lp.goldTotal': ['oro total', 'total gold', 'oro totale', 'or total', 'Gold gesamt'],
    'lp.land': ['Tierra', 'Land', 'Terra', 'Terre', 'Land'],
    'lp.seedCost': ['Semillas', 'Seeds', 'Semi', 'Graines', 'Saatgut'],
    'lp.seedFertCost': ['Semillas+fert', 'Seeds+fert', 'Semi+fert', 'Graines+engrais', 'Saatgut+Dünger'],
    'lp.shadow': ['<b>Precios sombra:</b> {land} · {budget}.', '<b>Shadow prices:</b> {land} · {budget}.', '<b>Prezzi ombra:</b> {land} · {budget}.', '<b>Prix fantômes :</b> {land} · {budget}.', '<b>Schattenpreise:</b> {land} · {budget}.'],
    'lp.shadowLandOn': ['+1 parcela → +{v} {unit}', '+1 plot → +{v} {unit}', '+1 appezzamento → +{v} {unit}', '+1 parcelle → +{v} {unit}', '+1 Feld → +{v} {unit}'],
    'lp.shadowLandOff': ['una parcela más no aumenta el óptimo', 'one more plot does not raise the optimum', 'un appezzamento in più non alza l’ottimo', 'une parcelle de plus n’augmente pas l’optimum', 'ein Feld mehr erhöht das Optimum nicht'],
    'lp.shadowBudgetOn': ['+1g de presupuesto → +{v} {unit}', '+1g budget → +{v} {unit}', '+1g di budget → +{v} {unit}', '+1g de budget → +{v} {unit}', '+1g Budget → +{v} {unit}'],
    'lp.shadowBudgetOff': ['el presupuesto no limita', 'the budget is not binding', 'il budget non limita', 'le budget ne limite pas', 'das Budget begrenzt nicht'],
    'lp.roundGap': ['LP continua: {lp} · plan entero: {ip} (pierde {gap} {unit} por redondear).', 'Continuous LP: {lp} · integer plan: {ip} (loses {gap} {unit} to rounding).', 'LP continua: {lp} · piano intero: {ip} (perde {gap} {unit} arrotondando).', 'LP continue : {lp} · plan entier : {ip} (perd {gap} {unit} à l’arrondi).', 'Kontinuierliche LP: {lp} · ganzzahliger Plan: {ip} (verliert {gap} {unit} durch Rundung).'],
    'lp.roundSame': ['LP continua y plan entero coinciden: {ip}.', 'Continuous LP and integer plan match: {ip}.', 'LP continua e piano intero coincidono: {ip}.', 'LP continue et plan entier coïncident : {ip}.', 'Kontinuierliche LP und ganzzahliger Plan stimmen überein: {ip}.'],
    'lp.simplexSummary': ['Ver tabla simplex final', 'Show final simplex table', 'Mostra tabella simplex finale', 'Voir le tableau simplex final', 'Finale Simplex-Tabelle zeigen'],
    'lp.simplexNote': ['La fila z muestra los costes reducidos y, en las columnas de holgura, los precios sombra. Las columnas marcadas son la base óptima.', 'The z row shows reduced costs and, in the slack columns, shadow prices. Marked columns are the optimal basis.', 'La riga z mostra i costi ridotti e, nelle colonne di scarto, i prezzi ombra. Le colonne marcate sono la base ottimale.', 'La ligne z montre les coûts réduits et, dans les colonnes d’écart, les prix fantômes. Les colonnes marquées sont la base optimale.', 'Die z-Zeile zeigt reduzierte Kosten und in den Schlupfspalten die Schattenpreise. Markierte Spalten sind die optimale Basis.'],

    /* ---------- dinámico: sólo oro ---------- */
    'money.noProfitable': ['No hay cultivos rentables con estas reglas.', 'No profitable crops under these rules.', 'Nessuna coltura redditizia con queste regole.', 'Aucune culture rentable avec ces règles.', 'Keine profitable Kultur unter diesen Regeln.'],
    'money.tryOther': ['Probá otra estación, día o modo de venta.', 'Try another season, day or sale mode.', 'Prova un’altra stagione, giorno o modalità di vendita.', 'Essayez une autre saison, un autre jour ou mode de vente.', 'Probiere eine andere Saison, einen anderen Tag oder Verkaufsmodus.'],
    'money.notEnough': ['Con <b>{budget}</b> no alcanza para ninguna semilla rentable. Subí el presupuesto.', 'With <b>{budget}</b> you cannot afford any profitable seed. Raise the budget.', 'Con <b>{budget}</b> non basta per nessun seme redditizio. Alza il budget.', 'Avec <b>{budget}</b>, aucune graine rentable n’est accessible. Augmentez le budget.', 'Mit <b>{budget}</b> reicht es für kein profitables Saatgut. Erhöhe das Budget.'],
    'money.seeds': ['semillas', 'seeds', 'semi', 'graines', 'Saatgut'],
    'money.seedsFert': ['semillas + fertilizante', 'seeds + fertilizer', 'semi + fertilizzante', 'graines + engrais', 'Saatgut + Dünger'],
    'money.parcels': ['{n} parcelas · {cost}', '{n} plots · {cost}', '{n} appezzamenti · {cost}', '{n} parcelles · {cost}', '{n} Felder · {cost}'],
    'money.moreCropsOne': ['Y {n} cultivo más en el mix.', 'And {n} more crop in the mix.', 'E {n} coltura in più nel mix.', 'Et {n} culture de plus dans le mélange.', 'Und {n} weitere Kultur im Mix.'],
    'money.moreCropsMany': ['Y {n} cultivos más en el mix.', 'And {n} more crops in the mix.', 'E {n} colture in più nel mix.', 'Et {n} cultures de plus dans le mélange.', 'Und {n} weitere Kulturen im Mix.'],
    'money.ratioSmall': ['{profit} / {cost}', '{profit} / {cost}', '{profit} / {cost}', '{profit} / {cost}', '{profit} / {cost}'],
    'money.kicker': ['LP 3 · oro y parcelas', 'LP 3 · gold and plots', 'LP 3 · oro e appezzamenti', 'LP 3 · or et parcelles', 'LP 3 · Gold und Felder'],
    'money.mix': ['Mix óptimo', 'Optimal mix', 'Mix ottimale', 'Mélange optimal', 'Optimaler Mix'],
    'money.sub': ['ganancia con {budget} · {n} de {plots} parcelas', 'profit with {budget} · {n} of {plots} plots', 'profitto con {budget} · {n} di {plots} appezzamenti', 'profit avec {budget} · {n} sur {plots} parcelles', 'Gewinn mit {budget} · {n} von {plots} Feldern'],
    'money.invested': ['Invertido', 'Invested', 'Investito', 'Investi', 'Investiert'],
    'money.plots': ['Parcelas', 'Plots', 'Appezzamenti', 'Parcelles', 'Felder'],
    'money.roi': ['Retorno', 'Return', 'Ritorno', 'Retour', 'Rendite'],
    'money.lpNote': ['La LP fraccionaria deja <b>{tiles}</b> parcelas de <b>{crop}</b> ({gold} en semillas). El plan entero redondea y mezcla: cada semilla cuesta {cost} y devuelve {profit}.', 'Fractional LP leaves <b>{tiles}</b> plots of <b>{crop}</b> ({gold} in seeds). The integer plan rounds and mixes: each seed costs {cost} and returns {profit}.', 'La LP frazionaria lascia <b>{tiles}</b> appezzamenti di <b>{crop}</b> ({gold} in semi). Il piano intero arrotonda e mescola: ogni seme costa {cost} e rende {profit}.', 'La LP fractionnaire laisse <b>{tiles}</b> parcelles de <b>{crop}</b> ({gold} en graines). Le plan entier arrondit et mélange : chaque graine coûte {cost} et rend {profit}.', 'Die fraktionale LP lässt <b>{tiles}</b> Felder mit <b>{crop}</b> ({gold} für Saatgut). Der ganzzahlige Plan rundet und mischt: Jedes Saatgut kostet {cost} und bringt {profit}.'],
    'money.bestPerSeed': ['mejor oro por semilla', 'best gold per seed', 'miglior oro per seme', 'meilleur or par graine', 'bestes Gold pro Saatgut'],
    'money.perGold': ['{ratio}× por cada oro invertido', '{ratio}× per gold invested', '{ratio}× per ogni oro investito', '{ratio}× par or investi', '{ratio}× pro investiertem Gold'],
    'money.sideNote': ['El ranking ordena por ganancia dividida por coste de semilla: sirve para saber qué rinde más por oro. El tope real lo pone la tierra.', 'The ranking sorts by profit divided by seed cost: it shows what returns the most per gold. Land is the real ceiling.', 'Il ranking ordina per profitto diviso per costo del seme: serve a sapere cosa rende di più per oro. Il tetto reale lo mette la terra.', 'Le classement trie par profit divisé par coût de graine : il montre ce qui rapporte le plus par or. La terre reste le vrai plafond.', 'Das Ranking sortiert nach Gewinn geteilt durch Saatgutkosten: Es zeigt, was pro Gold am meisten bringt. Die reale Grenze ist das Land.'],
    'money.leftCap': ['Tus {plots} parcelas están llenas y te sobran {gold}. Para gastar todo el oro con {crop} necesitarías unas {n} parcelas.', 'Your {plots} plots are full and {gold} is left over. To spend all that gold on {crop} you would need about {n} plots.', 'I tuoi {plots} appezzamenti sono pieni e avanzano {gold}. Per spendere tutto l’oro con {crop} servirebbero circa {n} appezzamenti.', 'Vos {plots} parcelles sont pleines et il reste {gold}. Pour dépenser tout cet or en {crop}, il faudrait environ {n} parcelles.', 'Deine {plots} Felder sind voll und {gold} bleiben übrig. Um all das Gold in {crop} zu stecken, bräuchtest du etwa {n} Felder.'],
    'money.leftSeed': ['Te sobran {gold}: no alcanza para otra semilla.', '{gold} left over: not enough for another seed.', 'Avanzano {gold}: non basta per un altro seme.', 'Il reste {gold} : pas assez pour une autre graine.', '{gold} übrig: reicht nicht für weiteres Saatgut.'],

    /* ---------- dinámico: tabla y notas ---------- */
    'table.qualityTitleProcess': ['{base} El procesado usa el precio base, así que la calidad no suma oro.', '{base} Processing uses the base price, so quality adds no gold.', '{base} La lavorazione usa il prezzo base, quindi la qualità non aggiunge oro.', '{base} La transformation utilise le prix de base, donc la qualité n’ajoute pas d’or.', '{base} Verarbeitung nutzt den Grundpreis, Qualität bringt also kein Gold.'],
    'assume.year2': ['Año <b>{year}+</b>: incluyo semillas que Pierre desbloquea en el año 2.', 'Year <b>{year}+</b>: I include seeds Pierre unlocks in year 2.', 'Anno <b>{year}+</b>: includo semi che Pierre sblocca nell’anno 2.', 'Année <b>{year}+</b> : j’inclus les graines que Pierre débloque en année 2.', 'Jahr <b>{year}+</b>: Ich beziehe Saatgut ein, das Pierre in Jahr 2 freischaltet.'],
    'assume.year1': ['Año <b>{year}</b>: excluyo ajo, alcachofa y lombarda.', 'Year <b>{year}</b>: I exclude garlic, artichoke and red cabbage.', 'Anno <b>{year}</b>: escludo aglio, carciofo e cavolo rosso.', 'Année <b>{year}</b> : j’exclus ail, artichaut et chou rouge.', 'Jahr <b>{year}</b>: Ich schließe Knoblauch, Artischocke und Rotkohl aus.'],
    'assume.cross': ['Los cultivos multiestación siguen hasta su última estación (maíz, trigo, girasol, café, fruta milenaria).', 'Multi-season crops continue to their last season (corn, wheat, sunflower, coffee, ancient fruit).', 'Le colture multi-stagione continuano fino all’ultima stagione (mais, grano, girasole, caffè, frutto antico).', 'Les cultures multi-saisons continuent jusqu’à leur dernière saison (maïs, blé, tournesol, café, fruit ancien).', 'Mehrsaison-Kulturen laufen bis zu ihrer letzten Saison (Mais, Weizen, Sonnenblume, Kaffee, Uralte Frucht).'],
    'assume.cut': ['Todo se corta el día 28 de la estación actual.', 'Everything stops on day 28 of the current season.', 'Tutto si ferma al giorno 28 della stagione attuale.', 'Tout s’arrête au jour 28 de la saison actuelle.', 'Alles endet am Tag 28 der aktuellen Saison.'],
    'assume.replant': ['Resiembra automática: al cosechar un cultivo de una sola cosecha, se vuelve a sembrar ese mismo día si alcanza.', 'Automatic replant: when a single-harvest crop is harvested, it is sown again the same day if it still fits.', 'Risemina automatica: raccolta una coltura a raccolto singolo, si risemina lo stesso giorno se c’è tempo.', 'Replantation automatique : une culture à récolte unique est resemée le jour même si cela tient.', 'Automatisches Nachsäen: Eine Einmal-Ernte wird am selben Tag neu gesät, wenn es noch passt.'],
    'assume.single': ['Una sola siembra por parcela; después queda libre.', 'One planting per plot; then it is free.', 'Una sola semina per appezzamento; poi resta libero.', 'Une seule plantation par parcelle ; ensuite elle est libre.', 'Eine Pflanzung pro Feld; danach ist es frei.'],
    'assume.limited': ['Incluyo semillas limitadas. Las que no se compran con oro entran con coste 0: es una cota superior.', 'I include limited seeds. Those not bought with gold enter at cost 0: it is an upper bound.', 'Includo semi limitati. Quelli non acquistabili con oro entrano a costo 0: è un limite superiore.', 'J’inclus les graines limitées. Celles non achetées avec de l’or entrent à coût 0 : c’est une borne haute.', 'Ich beziehe begrenztes Saatgut ein. Nicht mit Gold kaufbares zählt mit Kosten 0: eine Obergrenze.'],
    'assume.buyable': ['Solo semillas comprables con oro (Pierre, Oasis, Festival del Huevo).', 'Only seeds buyable with gold (Pierre, Oasis, Egg Festival).', 'Solo semi acquistabili con oro (Pierre, Oasi, Festival delle Uova).', 'Seulement les graines achetables avec de l’or (Pierre, Oasis, Festival des œufs).', 'Nur mit Gold kaufbares Saatgut (Pierre, Oase, Eierfest).'],
    'assume.noFert': ['Sin fertilizante: uso el precio base del cultivo, igual que las tablas de oro/día de la wiki.', 'No fertilizer: I use the crop’s base price, like the wiki gold/day tables.', 'Senza fertilizzante: uso il prezzo base della coltura, come le tabelle oro/giorno della wiki.', 'Sans engrais : j’utilise le prix de base de la culture, comme les tableaux or/jour du wiki.', 'Kein Dünger: Ich nutze den Grundpreis der Kultur, wie die Gold/Tag-Tabellen im Wiki.'],
    'assume.fert': ['Fertilizante <b>{fert}</b> a Nivel {lvl}: {cost} por siembra (una sola vez en cultivos que rebrotan). La venta cruda usa la calidad esperada.', 'Fertilizer <b>{fert}</b> at Level {lvl}: {cost} per planting (once for regrowing crops). Raw sale uses the expected quality.', 'Fertilizzante <b>{fert}</b> al Livello {lvl}: {cost} per semina (una volta per le colture che ricrescono). La vendita cruda usa la qualità attesa.', 'Engrais <b>{fert}</b> au Niveau {lvl} : {cost} par plantation (une fois pour les cultures qui repoussent). La vente brute utilise la qualité attendue.', 'Dünger <b>{fert}</b> auf Stufe {lvl}: {cost} pro Pflanzung (einmal bei nachwachsenden Kulturen). Der Rohverkauf nutzt die erwartete Qualität.'],
    'assume.process': ['Venta con <b>{process}</b>: uso el precio procesado de toda la cosecha, sin coste ni tiempo de barril/encurtidora y sin la profesión Artisan.', 'Sale with <b>{process}</b>: I use the processed price of the whole harvest, without keg/preserves jar cost or time and without Artisan.', 'Vendita con <b>{process}</b>: uso il prezzo lavorato dell’intero raccolto, senza costo né tempo di barile/vaso e senza Artisan.', 'Vente avec <b>{process}</b> : j’utilise le prix transformé de toute la récolte, sans coût ni temps de fût/conserveuse et sans Artisan.', 'Verkauf mit <b>{process}</b>: Ich nutze den Verarbeitungspreis der ganzen Ernte, ohne Fass-/Einmachglaskosten oder -zeit und ohne Artisan.'],
    'assume.raw': ['Venta cruda: el precio de venta del cultivo, sin procesar.', 'Raw sale: the crop’s sale price, unprocessed.', 'Vendita cruda: il prezzo di vendita della coltura, non lavorato.', 'Vente brute : le prix de vente de la culture, non transformé.', 'Rohverkauf: der Verkaufspreis der Kultur, unverarbeitet.'],
    'assume.day': ['Día {day} de {season}.', 'Day {day} of {season}.', 'Giorno {day} di {season}.', 'Jour {day} de {season}.', 'Tag {day} im {season}.'],
    'notes.qFert': ['Fertilizante · Nv {lvl}', 'Fertilizer · Lv {lvl}', 'Fertilizzante · Liv {lvl}', 'Engrais · Niv {lvl}', 'Dünger · St. {lvl}'],
    'notes.qAvg': ['Venta media', 'Average sale', 'Vendita media', 'Vente moyenne', 'Durchschnittsverkauf'],
    'notes.qCost': ['{cost}/siembra', '{cost}/planting', '{cost}/semina', '{cost}/plantation', '{cost}/Pflanzung'],
    'notes.qNote': ['Probabilidades calculadas con la fórmula del código de 1.6. Sin fertilizante la página usa el precio base para coincidir con la wiki; la calidad natural que da el nivel no se suma.', 'Chances calculated with the 1.6 code formula. Without fertilizer the page uses the base price to match the wiki; natural quality from level is not added.', 'Probabilità calcolate con la formula del codice 1.6. Senza fertilizzante la pagina usa il prezzo base per coincidere con la wiki; la qualità naturale del livello non si somma.', 'Probabilités calculées avec la formule du code 1.6. Sans engrais, la page utilise le prix de base pour correspondre au wiki ; la qualité naturelle du niveau n’est pas ajoutée.', 'Chancen mit der Formel aus dem 1.6-Code. Ohne Dünger nutzt die Seite den Grundpreis wie im Wiki; natürliche Qualität durch Stufe wird nicht addiert.'],
    'qualityNote.none': ['Precio base. Elegí uno para sumar calidad.', 'Base price. Pick one to add quality.', 'Prezzo base. Scegline uno per aggiungere qualità.', 'Prix de base. Choisissez-en un pour ajouter de la qualité.', 'Grundpreis. Wähle einen für Qualität.'],
    'qualityNote.avg': ['Venta media ×{avg} · {gold} oro{iridium}', 'Average sale ×{avg} · {gold} gold{iridium}', 'Vendita media ×{avg} · {gold} oro{iridium}', 'Vente moyenne ×{avg} · {gold} or{iridium}', 'Durchschnittsverkauf ×{avg} · {gold} Gold{iridium}'],
    'qualityNote.iridium': [' · {pct} iridio', ' · {pct} iridium', ' · {pct} iridio', ' · {pct} iridium', ' · {pct} Iridium'],
    'qualityNote.process': ['El procesado ignora la calidad; sólo suma coste.', 'Processing ignores quality; it only adds cost.', 'La lavorazione ignora la qualità; aggiunge solo costo.', 'La transformation ignore la qualité ; elle ne fait qu’ajouter du coût.', 'Verarbeitung ignoriert Qualität; sie kostet nur extra.'],
    'doc.title': ['Calculadora de cultivos Stardew Valley 1.6 | Oro y XP', 'Stardew Valley 1.6 Crop Calculator | Gold & XP', 'Calcolatore di colture Stardew Valley 1.6 | Oro e XP', 'Calculateur de cultures Stardew Valley 1.6 | Or et XP', 'Stardew Valley 1.6 Kultur-Rechner | Gold und XP'],
    'doc.description': ['Calculadora de cultivos de Stardew Valley 1.6: oro y XP por día, calendario, barril, encurtidora, fertilizante y nivel objetivo. Datos de la wiki.', 'Stardew Valley 1.6 crop calculator: gold and XP per day, calendar, keg, preserves jar, fertilizer and target level. Data checked against the wiki.', 'Calcolatore di colture per Stardew Valley 1.6: oro e XP al giorno, calendario, barile, vaso conserve, fertilizzante e livello obiettivo. Dati dalla wiki.', 'Calculateur de cultures Stardew Valley 1.6 : or et XP par jour, calendrier, fût, confiturier, engrais et niveau cible. Données du wiki.', 'Stardew Valley 1.6 Kultur-Rechner: Gold und XP pro Tag, Kalender, Fass, Einmachglas, Dünger und Zielstufe. Daten aus dem Wiki.'],
  };

  /* Nombres de cultivo por idioma (es sale de data.js). */
  const CROP_NAMES = {
    'blue-jazz': ['Blue Jazz', 'Jazz blu', 'Jazz bleu', 'Blauer Jazz'],
    carrot: ['Carrot', 'Carota', 'Carotte', 'Karotte'],
    cauliflower: ['Cauliflower', 'Cavolfiore', 'Chou-fleur', 'Blumenkohl'],
    'coffee-bean': ['Coffee Bean', 'Chicco di caffè', 'Grain de café', 'Kaffeebohne'],
    garlic: ['Garlic', 'Aglio', 'Ail', 'Knoblauch'],
    'green-bean': ['Green Bean', 'Fagiolino', 'Haricot vert', 'Grüne Bohne'],
    kale: ['Kale', 'Cavolo riccio', 'Chou kale', 'Grünkohl'],
    parsnip: ['Parsnip', 'Pastinaca', 'Panais', 'Pastinake'],
    potato: ['Potato', 'Patata', 'Pomme de terre', 'Kartoffel'],
    rhubarb: ['Rhubarb', 'Rabarbaro', 'Rhubarbe', 'Rhabarber'],
    strawberry: ['Strawberry', 'Fragola', 'Fraise', 'Erdbeere'],
    tulip: ['Tulip', 'Tulipano', 'Tulipe', 'Tulpe'],
    'unmilled-rice': ['Unmilled Rice', 'Riso non brillato', 'Riz non décortiqué', 'Ungeschälter Reis'],
    blueberry: ['Blueberry', 'Mirtillo', 'Myrtille', 'Blaubeere'],
    corn: ['Corn', 'Mais', 'Maïs', 'Mais'],
    hops: ['Hops', 'Luppolo', 'Houblon', 'Hopfen'],
    'hot-pepper': ['Hot Pepper', 'Peperoncino piccante', 'Piment', 'Peperoni'],
    melon: ['Melon', 'Melone', 'Melon', 'Melone'],
    poppy: ['Poppy', 'Papavero', 'Coquelicot', 'Mohn'],
    radish: ['Radish', 'Ravanello', 'Radis', 'Rettich'],
    'red-cabbage': ['Red Cabbage', 'Cavolo rosso', 'Chou rouge', 'Rotkohl'],
    starfruit: ['Starfruit', 'Frutto stellato', 'Fruit étoilé', 'Sternfrucht'],
    'summer-spangle': ['Summer Spangle', 'Spiga estiva', 'Fleur d’été', 'Sommerphlox'],
    'summer-squash': ['Summer Squash', 'Zucchina estiva', 'Courge d’été', 'Sommerkürbis'],
    sunflower: ['Sunflower', 'Girasole', 'Tournesol', 'Sonnenblume'],
    tomato: ['Tomato', 'Pomodoro', 'Tomate', 'Tomate'],
    wheat: ['Wheat', 'Grano', 'Blé', 'Weizen'],
    amaranth: ['Amaranth', 'Amaranto', 'Amarante', 'Amaranth'],
    artichoke: ['Artichoke', 'Carciofo', 'Artichaut', 'Artischocke'],
    beet: ['Beet', 'Barbabietola', 'Betterave', 'Rote Bete'],
    'bok-choy': ['Bok Choy', 'Pak choi', 'Pak choï', 'Pak Choi'],
    broccoli: ['Broccoli', 'Broccoli', 'Brocoli', 'Brokkoli'],
    cranberries: ['Cranberries', 'Mirtilli rossi', 'Canneberges', 'Moosbeeren'],
    eggplant: ['Eggplant', 'Melanzana', 'Aubergine', 'Aubergine'],
    'fairy-rose': ['Fairy Rose', 'Rosa fatata', 'Rose féerique', 'Feenrose'],
    grape: ['Grape', 'Uva', 'Raisin', 'Weintraube'],
    pumpkin: ['Pumpkin', 'Zucca', 'Citrouille', 'Kürbis'],
    yam: ['Yam', 'Igname', 'Igname', 'Yamswurzel'],
    powdermelon: ['Powdermelon', 'Melone polveroso', 'Melon poudreux', 'Pulvermelone'],
    'ancient-fruit': ['Ancient Fruit', 'Frutto antico', 'Fruit ancien', 'Uralte Frucht'],
    'cactus-fruit': ['Cactus Fruit', 'Fico d’India', 'Figue de Barbarie', 'Kaktusfeige'],
    pineapple: ['Pineapple', 'Ananas', 'Ananas', 'Ananas'],
    'taro-root': ['Taro Root', 'Radice di taro', 'Racine de taro', 'Taro-Wurzel'],
    'sweet-gem-berry': ['Sweet Gem Berry', 'Bacca di gemma dolce', 'Baie de gemme sucrée', 'Süße Edelsteinbeere'],
    'tea-leaves': ['Tea Leaves', 'Foglie di tè', 'Feuilles de thé', 'Teeblätter'],
  };

  const SEASON_NAMES = {
    spring: ['Primavera', 'Spring', 'Primavera', 'Printemps', 'Frühling'],
    summer: ['Verano', 'Summer', 'Estate', 'Été', 'Sommer'],
    fall: ['Otoño', 'Fall', 'Autunno', 'Automne', 'Herbst'],
    winter: ['Invierno', 'Winter', 'Inverno', 'Hiver', 'Winter'],
  };

  const KIND_NAMES = {
    vegetable: ['Verdura', 'Vegetable', 'Verdura', 'Légume', 'Gemüse'],
    fruit: ['Fruta', 'Fruit', 'Frutta', 'Fruit', 'Obst'],
    flower: ['Flor', 'Flower', 'Fiore', 'Fleur', 'Blume'],
    special: ['Especial', 'Special', 'Speciale', 'Spécial', 'Speziell'],
  };

  const PROCESS_NAMES = {
    none: ['Sin procesar', 'Unprocessed', 'Non lavorato', 'Non transformé', 'Unverarbeitet'],
    keg: ['Barril', 'Keg', 'Barile', 'Fût', 'Fass'],
    jar: ['Encurtidora', 'Preserves Jar', 'Vaso da conserve', 'Conserveuse', 'Einmachglas'],
  };
  const PROCESS_SHORT = {
    none: ['crudo', 'raw', 'crudo', 'brut', 'roh'],
    keg: ['barril', 'keg', 'barile', 'fût', 'Fass'],
    jar: ['encurtidora', 'preserves jar', 'vaso conserve', 'conserveuse', 'Einmachglas'],
  };

  const FERT_NAMES = {
    none: ['Sin fertilizante', 'No fertilizer', 'Nessun fertilizzante', 'Aucun engrais', 'Kein Dünger'],
    basic: ['Fertilizante básico', 'Basic Fertilizer', 'Fertilizzante base', 'Engrais de base', 'Basis-Dünger'],
    quality: ['Fertilizante de calidad', 'Quality Fertilizer', 'Fertilizzante di qualità', 'Engrais de qualité', 'Qualitäts-Dünger'],
    deluxe: ['Fertilizante delujo', 'Deluxe Fertilizer', 'Fertilizzante deluxe', 'Engrais de luxe', 'Deluxe-Dünger'],
  };
  const FERT_SHORT = {
    none: ['ninguno', 'none', 'nessuno', 'aucun', 'keiner'],
    basic: ['básico', 'basic', 'base', 'de base', 'Basis'],
    quality: ['calidad', 'quality', 'qualità', 'qualité', 'Qualität'],
    deluxe: ['delujo', 'deluxe', 'deluxe', 'de luxe', 'Deluxe'],
  };

  const PRODUCT_NAMES = {
    'Vino': ['Wine', 'Vino', 'Vin', 'Wein'],
    'Zumo': ['Juice', 'Succo', 'Jus', 'Saft'],
    'Gelatina': ['Jelly', 'Gelatina', 'Gelée', 'Gelee'],
    'Encurtidos': ['Pickles', 'Sottaceti', 'Pickles', 'Eingelegtes'],
    'Cerveza': ['Beer', 'Birra', 'Bière', 'Bier'],
    'Cerveza pálida': ['Pale Ale', 'Birra chiara', 'Pale ale', 'Helles Ale'],
    'Café': ['Coffee', 'Caffè', 'Café', 'Kaffee'],
    'Té verde': ['Green Tea', 'Tè verde', 'Thé vert', 'Grüner Tee'],
  };

  const SEED_SOURCES = {
    'Raccoon / Seed Spots': ['Raccoon / Seed Spots', 'Procione / Punti seme', 'Raton laveur / Points de graines', 'Waschbär / Samenstellen'],
    'Carrito viajero': ['Traveling Cart', 'Carro ambulante', 'Chariot ambulant', 'Reisewagen'],
    'Festival del Huevo (día 13)': ['Egg Festival (day 13)', 'Festival delle uova (giorno 13)', 'Fête des œufs (jour 13)', 'Eierfest (Tag 13)'],
    'Artefacto / Seed Maker': ['Artifact / Seed Maker', 'Artefatto / Produttore di semi', 'Artefact / Fabricant de graines', 'Artefakt / Samenmaschine'],
    'Comerciante de la isla (1 Magma Cap)': ['Island trader (1 Magma Cap)', "Mercante dell'isola (1 fungo magma)", "Marchand de l'île (1 chapeau de magma)", 'Inselhändler (1 Magma-Kappe)'],
    'Comerciante de la isla (2 Fragmentos de hueso)': ['Island trader (2 Bone Fragments)', "Mercante dell'isola (2 frammenti d'osso)", "Marchand de l'île (2 fragments d'os)", 'Inselhändler (2 Knochenstücke)'],
    'Receta de Caroline': ["Caroline's recipe", 'Ricetta di Caroline', 'Recette de Caroline', 'Carolines Rezept'],
  };

  const FORMULAS = {
    '3 × venta base': ['3 × base price', '3 × prezzo base', '3 × prix de base', '3 × Grundpreis'],
    '2,25 × venta base': ['2.25 × base price', '2,25 × prezzo base', '2,25 × prix de base', '2,25 × Grundpreis'],
    '2 × venta base + 50': ['2 × base price + 50', '2 × prezzo base + 50', '2 × prix de base + 50', '2 × Grundpreis + 50'],
    '5 granos → 1 café de 150g': ['5 beans → 1 coffee worth 150g', '5 chicchi → 1 caffè da 150g', '5 grains → 1 café de 150g', '5 Bohnen → 1 Kaffee für 150g'],
    '1 hoja → 100g': ['1 leaf → 100g', '1 foglia → 100g', '1 feuille → 100g', '1 Blatt → 100g'],
    '1 trigo → 200g': ['1 wheat → 200g', '1 grano → 200g', '1 blé → 200g', '1 Weizen → 200g'],
    '1 lúpulo → 300g': ['1 hop → 300g', '1 luppolo → 300g', '1 houblon → 300g', '1 Hopfen → 300g'],
  };

  let lang = 'es';
  const cache = new Map();
  const idx = () => Math.max(0, LANGS.indexOf(lang));
  const pick = (arr) => arr[idx()] ?? arr[0];
  const pick4 = (arr) => arr[Math.max(0, idx() - 1)] ?? arr[0];
  const fill = (s, vars) => (vars ? s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m)) : s);

  function t(key, vars) {
    const entry = DICT[key];
    const raw = entry ? pick(entry) : key;
    return fill(raw, vars);
  }

  function cropName(c) {
    if (!c) return '';
    if (lang === 'es') return c.es;
    const n = CROP_NAMES[c.id];
    return n ? pick4(n) : c.en;
  }
  function cropEn(c) { return c ? c.en : ''; }
  function seasonName(key) { const n = SEASON_NAMES[key]; return n ? pick(n) : key; }
  function kindName(key) { const n = KIND_NAMES[key]; return n ? pick(n) : key; }
  function processName(mode) { const n = PROCESS_NAMES[mode]; return n ? pick(n) : mode; }
  function processShort(mode) { const n = PROCESS_SHORT[mode]; return n ? pick(n) : mode; }
  function fertName(key) { const n = FERT_NAMES[key]; return n ? pick(n) : key; }
  function fertShort(key) { const n = FERT_SHORT[key]; return n ? pick(n) : key; }
  function productName(es) { if (lang === 'es') return es; const n = PRODUCT_NAMES[es]; return n ? pick4(n) : es; }
  function seedSource(es) { if (lang === 'es') return es; const n = SEED_SOURCES[es]; return n ? pick4(n) : es; }
  function formula(es) { if (lang === 'es') return es; const n = FORMULAS[es]; return n ? pick4(n) : es; }

  function numberFormat(digits = 0) {
    const k = `${lang}:${digits}`;
    if (!cache.has(k)) {
      cache.set(k, new Intl.NumberFormat(LOCALES[lang] || 'es-ES', {
        minimumFractionDigits: digits, maximumFractionDigits: digits,
      }));
    }
    return cache.get(k);
  }

  function setLang(next) {
    lang = LANGS.includes(next) ? next : 'es';
    document.documentElement.lang = lang;
    return lang;
  }

  function apply(root = document) {
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    root.querySelectorAll('[data-i18n-html]').forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    root.querySelectorAll('[data-i18n-title]').forEach((el) => {
      el.setAttribute('title', t(el.dataset.i18nTitle));
    });
    root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      el.setAttribute('aria-label', t(el.dataset.i18nAria));
    });
    root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
    });
  }

  function langName(code) {
    return LANG_NAMES[code] || code;
  }

  return {
    LANGS, LANG_NAMES, LOCALES, FLAGS,
    get lang() { return lang; },
    t, langName, cropName, cropEn, seasonName, kindName, processName, processShort,
    fertName, fertShort, productName, seedSource, formula, numberFormat, setLang, apply,
  };
})();
