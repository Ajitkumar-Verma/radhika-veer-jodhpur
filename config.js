/* Change names, dates, places and wording here. Nothing else needs editing.
   whatsapp: a number such as '919800000000' adds a "Send on WhatsApp" button to replies. music: a file such as 'assets/song.mp3'; empty plays the wedding song written in `song`. */
const INVITE = {
  bride: {
    first: "Radhika",
    last: "Bhati",
    parents: "Sunita and Harish Bhati"
  },
  groom: {
    first: "Veer",
    last: "Solanki",
    parents: "Kavita and Rajendra Solanki"
  },
  city: "Jodhpur",
  dateLine: "Saturday, 4 December 2027",
  wedding: "2027-12-04",
  message: "The dhol is tuned, the turmeric is ground and the courtyard is swept. All that is missing is you.",
  replyBy: "Please reply by 12 November 2027",
  venue: {
    name: "Genda Haveli",
    address: "Near Navchokiya, old city, Jodhpur",
    note: "The lanes are narrow. Leave the car at the gate and follow the drums.",
    map: "Navchokiya, Jodhpur"
  },
  events: [
    {
      name: "Haldi",
      start: "2027-12-03T10:00:00",
      end: "2027-12-03T13:00:00",
      line: "Yellow clothes. Nobody leaves clean"
    },
    {
      name: "Sangeet",
      start: "2027-12-03T19:00:00",
      end: "2027-12-03T23:30:00",
      line: "Ghoomar in the courtyard, dal baati after"
    },
    {
      name: "Baraat and Phere",
      start: "2027-12-04T17:00:00",
      end: "2027-12-04T23:00:00",
      line: "Meet the horse at five, the fire is lit at eight"
    }
  ],
  song: {
    bpm: 116,
    root: 261.63,
    lead: "shehnai+shehnai",
    chords: [
      [0, 4, 7],
      [0, 4, 7],
      [5, 9, 12],
      [7, 10, 14]
    ],
    drum: 0.8,
    drums: [
      "D.TTD.T.D.TTD.TT ....C.......C... z.z.z.z.z.z.z.z.",
      "DTDTDTDTDDTTDTTT ....C...C.C.C.C. zzzzzzzzzzzzzzzz"
    ],
    tune: "7*.5 7*.5 9*.5 7*.5 12 10 | 9*.5 10*.5 9*.5 7*.5 5 7 | 5*.5 5*.5 7*.5 5*.5 9 7 | 4*.5 5*.5 4*.5 2*.5 0*2 | 7*.5 9*.5 12*.5 12*.5 14 12 | 16*.5 14*.5 12*.5 14*.5 12 10 | 9*.5 10*.5 12*.5 10*.5 9 7 | 5*.5 4*.5 2*.5 4*.5 0*2 | 12 12*.5 14*.5 16 16 | 17*.5 16*.5 14*.5 16*.5 14 12 | 10 10*.5 12*.5 14 14 | 16*.5 14*.5 12*.5 10*.5 12*2 | 7*.5 9*.5 10*.5 9*.5 7 5 | 9*.5 7*.5 5*.5 7*.5 5 4 | 2*.5 4*.5 5*.5 7*.5 9 10 | 12*3 r"
  },
  timezone: "+05:30",
  whatsapp: "",
  music: ""
};
