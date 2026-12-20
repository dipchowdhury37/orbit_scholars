/* ===== Teachers and their presentations =====
   To add a presentation: create decks/<id>.js, add a <script> line for it in index.html,
   then add an entry to that teacher's "presentations" list below. */
window.TEACHERS = {
  oasib: {
    name: 'Oasib', photo: 'images/profile-pic/oasib.jpg',
    presentations: []
  },
  shourob: { name: 'Shourob', photo: 'images/profile-pic/shourob.jpg', presentations: [] },
  zunayed: {
    name: 'Zunayed', photo: 'images/profile-pic/zunayed.jpg',
    presentations: [
      { id: 'zunayed-1', title: 'Sample Presentation', desc: 'Placeholder deck showing every interactive slide type.' }
    ]
  },
  dip:     { name: 'Dip',     photo: 'images/profile-pic/dip.jpg',     presentations: [] }
};
