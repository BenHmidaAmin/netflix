const movies = [
  {
    "id": 1,
    "name": "Red Notice",
    "posterUrl": "https://image.tmdb.org/t/p/w500/lAXONuqg41NwUMuzMiFvicDET9Y.jpg",
    "description": "An FBI profiler teams up with the world's greatest art thief to catch an even more notorious criminal.",
    "rating": 3.2,
    "genre": "Action",
    "year": 2021
  },
  {
    "id": 2,
    "name": "The Adam Project",
    "posterUrl": "https://image.tmdb.org/t/p/w500/wFjboE0aFZNbVOF05fzrka9Fqyx.jpg",
    "description": "A time-traveling pilot teams up with his younger self to save the future.",
    "rating": 3.6,
    "genre": "Sci-Fi",
    "year": 2022
  },
  {
    "id": 3,
    "name": "Bird Box",
    "posterUrl": "https://image.tmdb.org/t/p/w500/rGfGfgL2pEPCfhIvqHXieXFn7gp.jpg",
    "description": "A mother and her children struggle to survive in a world where mysterious forces cause people to take their own lives.",
    "rating": 3.5,
    "genre": "Thriller",
    "year": 2018
  },
  {
    "id": 4,
    "name": "Extraction",
    "posterUrl": "https://image.tmdb.org/t/p/w500/nygOUcBKPHFTbxsYRFZVePqgPK6.jpg",
    "description": "A fearless black-market mercenary embarks on a deadly mission to rescue a kidnapped crime lord's son.",
    "rating": 3.6,
    "genre": "Action",
    "year": 2020
  },
  {
    "id": 5,
    "name": "The Irishman",
    "posterUrl": "https://image.tmdb.org/t/p/w500/mbm8k3GFhXS0ROd9AD1gqYbIFbM.jpg",
    "description": "An aging hitman recalls his past involvement with the Bufalino crime family and the disappearance of Jimmy Hoffa.",
    "rating": 4.3,
    "genre": "Drama",
    "year": 2019
  },
  {
    "id": 6,
    "name": "Don't Look Up",
    "posterUrl": "https://image.tmdb.org/t/p/w500/th4E1yqsE8DGpAseLiUrI60Hf8V.jpg",
    "description": "Two astronomers try to warn humanity about a planet-killing comet heading toward Earth.",
    "rating": 3.7,
    "genre": "Comedy",
    "year": 2021
  },
  {
    "id": 7,
    "name": "The Gray Man",
    "posterUrl": "https://image.tmdb.org/t/p/w500/8cXbitsS6dWQ5gfMTZdorpAAzEH.jpg",
    "description": "A CIA operative on the run from a sociopathic mercenary uncovers dark agency secrets.",
    "rating": 3.3,
    "genre": "Action",
    "year": 2022
  },
  {
    "id": 8,
    "name": "Enola Holmes",
    "posterUrl": "https://image.tmdb.org/t/p/w500/riYInlsq2kf1AWoGm80JQW5dLKp.jpg",
    "description": "Sherlock Holmes' rebellious teenage sister solves mysteries while searching for her missing mother.",
    "rating": 3.8,
    "genre": "Mystery",
    "year": 2020
  },
  {
    "id": 9,
    "name": "Glass Onion: A Knives Out Mystery",
    "posterUrl": "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/192/2022/10/25111047/gOrfE0tX7aLjRR12vveQvBHHGa.jpg",
    "description": "Detective Benoit Blanc travels to a private island to solve a murder involving a group of wealthy friends.",
    "rating": 4,
    "genre": "Mystery",
    "year": 2022
  },
  {
    "id": 10,
    "name": "The Mother",
    "posterUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmIfngQeZioDy-VhFApmte5RA5yi8CF0UJ8vv7xNP5GrZVm-pMHqoI7LbStuOFsSPgHP1f&s=10",
    "description": "A deadly assassin comes out of hiding to protect the daughter she once abandoned from dangerous enemies.",
    "rating": 3.2,
    "genre": "Action",
    "year": 2023
  },
  {
    "id": 11,
    "name": "The Kissing Booth",
    "posterUrl": "https://image.tmdb.org/t/p/w500/7Dktk2ST6aL8h9Oe5rpk903VLhx.jpg",
    "description": "A high-school student’s first kiss with her best friend's brother leads to unexpected romance and conflict.",
    "rating": 3,
    "genre": "Romance",
    "year": 2018
  },
  {
    "id": 12,
    "name": "Do Revenge",
    "posterUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMEAOW53vXmduhFp6uCZgPrIn9PtFPvwrPIMgNhD-DvyKJJsC5ttOTekgagSz2WqzEsz0S9Q&s=10",
    "description": "Two high-school students form an unlikely alliance to take revenge on each other's bullies.",
    "rating": 3.6,
    "genre": "Comedy",
    "year": 2022
  },
  {
    "id": 13,
    "name": "The Lovebirds",
    "posterUrl": "https://m.media-amazon.com/images/M/MV5BM2FlZTJmMDktNGMwYy00NjNiLTg2MTItYmNkODRkNDFhMjA5XkEyXkFqcGc@._V1_QL75_UX190_CR0,0,190,281_.jpg",
    "description": "A couple accidentally becomes involved in a murder mystery and must clear their names.",
    "rating": 3.1,
    "genre": "Comedy",
    "year": 2020
  },
  {
    "id": 14,
    "name": "Afterlife of the Party",
    "posterUrl": "https://dnm.nflximg.net/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABUEY3tnruECSpcZwDaQLbsJ9oS2ttHUoI25WeUlwnWyfU837MVsYU9c4lH_Z9WCm8I56GXzGDcsldZXTCyHGWFNChuEamSZfshPH.jpg?r=f4e",
    "description": "A social butterfly who dies unexpectedly gets a second chance to fix mistakes from her life.",
    "rating": 3,
    "genre": "Comedy",
    "year": 2021
  },
  {
    "id": 15,
    "name": "KPop Demon Hunters",
    "posterUrl": "https://cdn.premiumkino.de/movie/3615/67d5c1891fc63bc231d0253c0fa6e314_w900.webp",
    "description": "A group of K-pop superstars secretly protect the world by battling supernatural demons.",
    "rating": 4.1,
    "genre": "Animation",
    "year": 2025
  },
  {
    "id": 16,
    "name": 'Inception',
    "posterUrl": "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    "description": 'A thief who steals secrets through dreams is offered a chance to have his past erased by planting an idea.',
    "rating": 4.5,
    "genre": "Sci-Fi",
    "year": 2010
  },
  {
    "id": 17,
    "name": 'The Dark Knight',
    "posterUrl": "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    "description": 'Batman faces the Joker, a criminal mastermind who plunges Gotham into chaos.',
    "rating": 4.7,
    "genre": "Action",
    "year": 2008
  },
  {
    "id": 18,
    "name": 'Interstellar',
    "posterUrl": "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    "description": "Explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    "rating": 4.4,
    "genre": "Sci-Fi",
    "year": 2014
  },
  {
    "id": 19,
    "name": 'Parasite',
    "posterUrl": "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    "description": 'A poor family schemes to become employed by a wealthy household, with unexpected consequences.',
    "rating": 4.6,
    "genre": "Thriller",
    "year": 2019
  },
  {
    "id": 20,
    "name": 'Spider-Man: Into the Spider-Verse',
    "posterUrl": "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
    "description": 'Teen Miles Morales becomes Spider-Man and meets heroes from other dimensions.',
    "rating": 4.5,
    "genre": "Animation",
    "year": 2018
  },
  {
    "id": 21,
    "name": 'Coco',
    "posterUrl": "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",
    "description": "A boy journeys to the Land of the Dead to uncover the story behind his family's music ban.",
    "rating": 4.4,
    "genre": "Animation",
    "year": 2017
  },
  {
    "id": 22,
    "name": 'Knives Out',
    "posterUrl": "https://image.tmdb.org/t/p/w500/pThyQovXQrw2m0s9x82twj48Jq4.jpg",
    "description": 'A detective investigates the death of a patriarch of an eccentric, combative family.',
    "rating": 4.2,
    "genre": "Mystery",
    "year": 2019
  },
  {
    "id": 23,
    "name": 'Mad Max: Fury Road',
    "posterUrl": "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
    "description": 'In a desert wasteland, a drifter and a rebel warrior flee a tyrant across the dunes.',
    "rating": 4.3,
    "genre": "Action",
    "year": 2015
  },
  {
    "id": 24,
    "name": 'Get Out',
    "posterUrl": "https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg",
    "description": "A young photographer uncovers a disturbing secret when he visits his girlfriend's family.",
    "rating": 4.2,
    "genre": "Thriller",
    "year": 2017
  },
  {
    "id": 25,
    "name": 'La La Land',
    "posterUrl": "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",
    "description": 'A jazz pianist and an aspiring actress fall in love while chasing their dreams in Los Angeles.',
    "rating": 4.0,
    "genre": "Romance",
    "year": 2016
  },
  {
    "id": 26,
    "name": 'The Notebook',
    "posterUrl": "https://image.tmdb.org/t/p/w500/rNzQyW4f8B8cQeg7Dgj3n6eT5k9.jpg",
    "description": 'A poor young man and a rich young woman fall in love in the 1940s, against all odds.',
    "rating": 3.9,
    "genre": "Romance",
    "year": 2004
  },
  {
    "id": 27,
    "name": 'Superbad',
    "posterUrl": "https://image.tmdb.org/t/p/w500/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg",
    "description": 'Two co-dependent teenagers try to enjoy a last wild night before graduating high school.',
    "rating": 3.8,
    "genre": "Comedy",
    "year": 2007
  },
  {
    "id": 28,
    "name": 'The Grand Budapest Hotel',
    "posterUrl": "https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg",
    "description": 'A legendary concierge and his lobby boy get caught up in the theft of a priceless painting.',
    "rating": 4.1,
    "genre": "Comedy",
    "year": 2014
  },
  {
    "id": 29,
    "name": 'Gladiator',
    "posterUrl": "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    "description": 'A betrayed Roman general fights his way through the arena to avenge his family.',
    "rating": 4.4,
    "genre": "Drama",
    "year": 2000
  },
  {
    "id": 30,
    "name": 'Forrest Gump',
    "posterUrl": "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
    "description": 'The life story of a kind-hearted man who unwittingly shapes decades of American history.',
    "rating": 4.5,
    "genre": "Drama",
    "year": 1994
  },
  {
    "id": 31,
    "name": 'The Shawshank Redemption',
    "posterUrl": "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    "description": 'Two imprisoned men bond over years, finding solace and eventual redemption through decency.',
    "rating": 4.8,
    "genre": "Drama",
    "year": 1994
  },
  {
    "id": 32,
    "name": 'Spirited Away',
    "posterUrl": "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    "description": "A girl wanders into a world of spirits and must free her parents from a witch's spell.",
    "rating": 4.6,
    "genre": "Animation",
    "year": 2001
  },
  {
    "id": 33,
    "name": 'Dune',
    "posterUrl": "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    "description": "A noble family becomes embroiled in a war for control over the galaxy's most valuable asset.",
    "rating": 4.2,
    "genre": "Sci-Fi",
    "year": 2021
  },
  {
    "id": 34,
    "name": 'John Wick',
    "posterUrl": "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
    "description": 'A retired hitman seeks vengeance against the men who took everything from him.',
    "rating": 4.0,
    "genre": "Action",
    "year": 2014
  },
  {
    "id": 35,
    "name": 'Se7en',
    "posterUrl": "https://image.tmdb.org/t/p/w500/6yoghtyTpznpBik8EngEmJskVUO.jpg",
    "description": 'Two detectives hunt a serial killer who uses the seven deadly sins as his motives.',
    "rating": 4.4,
    "genre": "Thriller",
    "year": 1995
  },
  {
    "id": 36,
    "name": 'Shutter Island',
    "posterUrl": "https://www.imdb.com/title/tt1130884/",
    "description": "A U.S. Marshal investigates a psychiatric facility's disappearance and questions his own sanity.",
    "rating": 4.2,
    "genre": "Mystery",
    "year": 2010
  },
  {
    "id": 37,
    "name": 'Gone Girl',
    "posterUrl": "https://thekfs.ca/moviemart-title/gone-girl",
    "description": 'A husband becomes the prime suspect when his wife vanishes on their fifth anniversary.',
    "rating": 4.1,
    "genre": "Mystery",
    "year": 2014
  },
  {
    "id": 38,
    "name": 'The Princess Bride',
    "posterUrl": "https://savoytheater.com/movies/the-princess-bride/",
    "description": 'A farmhand sets out to rescue his true love from a villainous prince.',
    "rating": 4.1,
    "genre": "Romance",
    "year": 1987
  },
  {
    "id": 39,
    "name": 'Toy Story',
    "posterUrl": "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg",
    "description": 'A cowboy doll feels threatened when a new spaceman action figure becomes the top toy.',
    "rating": 4.5,
    "genre": "Animation",
    "year": 1995
  },
  {
    "id": 40,
    "name": 'Everything Everywhere All at Once',
    "posterUrl": "https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg",
    "description": 'A laundromat owner is swept into an adventure where she must save the multiverse.',
    "rating": 4.3,
    "genre": "Comedy",
    "year": 2022
  }
];

export default movies;
