const events = [
  {
    "id": "1",
    "title": "Summer Party 2024",
    "desc": "Una serata di divertimento sotto le stelle",
    "date": "2024-07-15T20:00",
    "place": "Via Roma 123",
    "category": "Party",
    "image": "img/es1.webp",
    "artist": ""
  },
  {
    "id": "2",
    "title": "Concerto di Ariana Grande",
    "desc": "Il concerto dell'anno con Ariana Grande",
    "date": "2024-08-20T19:30",
    "place": "Corso Italia 456",
    "category": "Concerto",
    "image": "img/es2.webp",
    "artist": "Ariana Grande"
  },
  {
    "id": "3",
    "title": "Festival della musica indie",
    "desc": "Tre giorni di musica indie e divertimento",
    "date": "2024-09-10T14:00",
    "place": "Viale Kennedy 789",
    "category": "Festival",
    "image": "img/es3.webp",
    "artist": ""
  },
  {
    "id": "4",
    "title": "Festa sulla spiaggia",
    "desc": "Una serata di musica e divertimento in riva al mare",
    "date": "2024-07-30T21:00",
    "place": "Via Garibaldi 456",
    "category": "Party",
    "image": "",
    "artist": ""
  },
  {
    "id": "5",
    "title": "Mostra d'arte contemporanea",
    "desc": "Una esposizione di opere d'arte moderne",
    "date": "2024-08-05T10:00",
    "place": "Largo Kennedy 789",
    "category": "Mostra",
    "image": "",
    "artist": ""
  },
  {
    "id": "6",
    "title": "Conferenza sulla tecnologia",
    "desc": "Un evento per discutere delle ultime innovazioni nel settore tecnologico",
    "date": "2024-08-15T14:30",
    "place": "Piazza Dante 123",
    "category": "Conferenza",
    "image": "",
    "artist": ""
  },
  {
    "id": "7",
    "title": "Sfilata di moda autunno/inverno",
    "desc": "Le ultime tendenze della moda sulle passerelle",
    "date": "2024-09-01T18:00",
    "place": "Viale Marconi 987",
    "category": "Sfilata di moda",
    "image": "",
    "artist": ""
  },
  {
    "id": "8",
    "title": "Gara di triathlon",
    "desc": "Una sfida di nuoto, ciclismo e corsa",
    "date": "2024-09-10T08:00",
    "place": "Corso Vittorio Emanuele 654",
    "category": "Gara sportiva",
    "image": "",
    "artist": ""
  },
  {
    "id": "9",
    "title": "Inaugurazione nuova sede aziendale",
    "desc": "Una cerimonia per festeggiare l'apertura della nuova sede",
    "date": "2024-09-20T17:00",
    "place": "Via Leonardo da Vinci 321",
    "category": "Inaugurazione",
    "image": "",
    "artist": ""
  },
  {
    "id": "10",
    "title": "Fiera dell'elettronica",
    "desc": "Uno spazio dedicato alle ultime novità nel campo dell'elettronica",
    "date": "2024-10-05T10:00",
    "place": "Piazza della Repubblica 789",
    "category": "Fiera",
    "image": "",
    "artist": ""
  },
  {
    "id": "11",
    "title": "Torneo di calcetto",
    "desc": "Una competizione di calcio a 5 tra squadre amatoriali",
    "date": "2024-10-15T15:00",
    "place": "Via Roma 987",
    "category": "Torneo",
    "image": "",
    "artist": ""
  },
  {
    "id": "12",
    "title": "Concerto unplugged",
    "desc": "Un concerto acustico in un ambiente intimo",
    "date": "2024-11-02T20:30",
    "place": "Lungomare 123",
    "category": "Concerto",
    "image": "",
    "artist": ""
  },
  {
    "id": "13",
    "title": "Festa della birra",
    "desc": "Una festa dedicata alla birra con degustazioni e musica dal vivo",
    "date": "2024-11-20T18:00",
    "place": "Piazza del Popolo 456",
    "category": "Party",
    "image": "",
    "artist": ""
  },
  {
    "id": "14",
    "title": "Workshop di fotografia",
    "desc": "Un corso pratico per imparare le tecniche di fotografia",
    "date": "2024-12-10T09:00",
    "place": "Viale dei Giardini 789",
    "category": "Workshop",
    "image": "",
    "artist": ""
  },
  {
    "id": "15",
    "title": "Conferenza sul cambiamento climatico",
    "desc": "Un dibattito su come affrontare le sfide ambientali",
    "date": "2025-01-05T11:00",
    "place": "Via delle Rose 654",
    "category": "Conferenza",
    "image": "",
    "artist": ""
  },
  {
    "id": "16",
    "title": "Gala di beneficenza",
    "desc": "Una serata di raccolta fondi per cause umanitarie",
    "date": "2025-02-14T19:00",
    "place": "Piazza Navona 321",
    "category": "Gala",
    "image": "",
    "artist": ""
  },
  {
    "id": "17",
    "title": "Festival del cibo di strada",
    "desc": "Una kermesse gastronomica con specialità di tutto il mondo",
    "date": "2025-03-10T16:00",
    "place": "Corso Buenos Aires 789",
    "category": "Party",
    "image": "",
    "artist": ""
  },
  {
    "id": "18",
    "title": "Premiazione degli Oscar",
    "desc": "La cerimonia più prestigiosa del cinema mondiale",
    "date": "2025-04-01T20:00",
    "place": "Viale dei Pini 654",
    "category": "Premiazione",
    "image": "",
    "artist": ""
  },
  {
    "id": "19",
    "title": "Corsa di beneficenza",
    "desc": "Una maratona a scopo benefico",
    "date": "2025-05-02T09:00",
    "place": "Largo Colombo 321",
    "category": "Corsa podistica",
    "image": "",
    "artist": ""
  },
  {
    "id": "20",
    "title": "Saggio di danza",
    "desc": "Una performance di danza classica e contemporanea",
    "date": "2025-06-15T17:30",
    "place": "Via Milano 789",
    "category": "Spettacolo teatrale",
    "image": "",
    "artist": ""
  },
  {
    "id": "21",
    "title": "Torneo di scacchi",
    "desc": "Una competizione di scacchi aperta a tutti gli appassionati",
    "date": "2025-07-10T14:00",
    "place": "Corso Umberto 654",
    "category": "Torneo",
    "image": "",
    "artist": ""
  },
  {
    "id": "22",
    "title": "Concerto jazz",
    "desc": "Una serata di musica jazz sotto le stelle",
    "date": "2025-08-20T21:00",
    "place": "Via dei Mille 321",
    "category": "Concerto",
    "image": "",
    "artist": ""
  },
  {
    "id": "23",
    "title": "Esibizione di magia",
    "desc": "Uno spettacolo di illusionismo e magia",
    "date": "2025-09-05T19:00",
    "place": "Piazza San Pietro 789",
    "category": "Spettacolo teatrale",
    "image": "",
    "artist": ""
  }
];
const categories = [
  "Concerto",
  "Festival",
  "Party",
  "Mostra",
  "Sagra",
  "Esposizione",
  "Presentazione",
  "Conferenza",
  "Workshop",
  "Fiera",
  "Incontro",
  "Spettacolo teatrale",
  "Sfilata di moda",
  "Gara sportiva",
  "Riunione",
  "Concorso",
  "Degustazione",
  "Premiazione",
  "Corsa podistica",
  "Gala",
  "Torneo",
  "Cerimonia",
  "Inaugurazione"
];