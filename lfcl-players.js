/* ==========================================================================
   LFCL — REGISTERED PLAYERS  (lfcl-players.js)
   The single list of every registered player: name, number, position, age,
   category, auction price and photo. The squad pages, the match reports, the
   Top Scorers table and the player autocomplete ALL read from here.
   Loaded before lfcl-results.js and script.js.
   ========================================================================== */
try {
/* LFCL Season 1 — official squads (source: Crafted Sports Auction team-wise PDF).
   Edit names / ages / prices here — one player per line. Photos live in assets/players/.
   Names ending in "…" were cut short in the source PDF. No phone numbers are published on the site. */
window.LFCL_SQUADS = {
  arsenal: { name: "ARSENAL", a: "#ef2b36", b: "#ffd9a0", players: [
    { no: 2, name: "Purushottam Sanjay K…", pos: "DEF", age: 27, tier: "PRO", price: 17, photo: "assets/players/arsenal-02.jpg" },
    { no: 7, name: "Karan Jadhav", pos: "DEF", age: 26, tier: "ELITE", price: 16, photo: "assets/players/arsenal-07.jpg" },
    { no: 11, name: "Atharva Bhumkar", pos: "DEF", age: 21, tier: "PRO", price: 28, photo: "assets/players/arsenal-11.jpg" },
    { no: 29, name: "Swaraj Sachin Hande", pos: "MID", age: 16, tier: "PRO", price: 21, photo: "assets/players/arsenal-29.jpg" },
    { no: 45, name: "Sujit Tandle", pos: "FWD", age: 18, tier: "PRO", price: 10, photo: "assets/players/arsenal-45.jpg" },
    { no: 46, name: "Rameshwar (Robin) S…", pos: "GK", age: 35, tier: "GOALKEEPER", price: 70, photo: "assets/players/arsenal-46.jpg" },
    { no: 52, name: "Govind Bangad", pos: "FWD", age: 26, tier: "ELITE", price: 28, photo: "assets/players/arsenal-52.jpg" },
    { no: 62, name: "Ranjit Shailendra Dawle", pos: "DEF", age: 16, tier: "JUNIORS", price: 7, photo: "assets/players/arsenal-62.jpg" },
    { no: 71, name: "Manandro Koch", pos: "DEF", age: 17, tier: "JUNIORS", price: 18, photo: "assets/players/arsenal-71.jpg" },
    { no: 78, name: "Qureshi Ayan Yaseen", pos: "DEF", age: 19, tier: "ELITE", price: 80, photo: "assets/players/arsenal-78.jpg" }
  ] },
  united: { name: "MANCHESTER UNITED", a: "#e53935", b: "#fbe122", players: [
    { no: 10, name: "Swaraj Bhumkar", pos: "MID", age: 17, tier: "ELITE", price: 46, photo: "assets/players/united-10.jpg" },
    { no: 15, name: "Nayan Birajdar", pos: "FWD", age: 27, tier: "PRO", price: 10, photo: "assets/players/united-15.jpg" },
    { no: 16, name: "Yuvraj Jadhav", pos: "DEF", age: 31, tier: "PRO", price: 19, photo: "assets/players/united-16.jpg" },
    { no: 17, name: "Harsh Walakate", pos: "MID", age: 22, tier: "JUNIORS", price: 10, photo: "assets/players/united-17.jpg" },
    { no: 24, name: "Nishant Aradle", pos: "DEF", age: 27, tier: "PRO", price: 21, photo: "assets/players/united-24.jpg" },
    { no: 30, name: "Ojas Rathod", pos: "FWD", age: 16, tier: "PRO", price: 20, photo: "assets/players/united-30.jpg" },
    { no: 33, name: "Rehan Mahebub Patel", pos: "FWD", age: 18, tier: "ELITE", price: 50, photo: "assets/players/united-33.jpg" },
    { no: 49, name: "Yashwardhan Nile…", pos: "MID", age: 20, tier: "ELITE", price: 74, photo: "assets/players/united-49.jpg" },
    { no: 54, name: "Somesh Yuvraj Dane", pos: "DEF", age: 18, tier: "JUNIORS", price: 10, photo: "assets/players/united-54.jpg" },
    { no: 75, name: "Aadil Yakub Shaikh", pos: "GK", age: 22, tier: "GOALKEEPER", price: 29, photo: "assets/players/united-75.jpg" }
  ] },
  juve: { name: "JUVENTUS", a: "#e6e8f2", b: "#9aa3bd", players: [
    { no: 3, name: "Vishwajeet Vishwa…", pos: "FWD", age: 23, tier: "PRO", price: 16, photo: "assets/players/juve-03.jpg" },
    { no: 8, name: "Ahemadkhan Salim…", pos: "FWD", role: "LEFT WINGER", age: 23, tier: "ELITE", price: 30, photo: "assets/players/juve-08.jpg" },
    { no: 20, name: "Tattapure Jafar Gausp…", pos: "DEF", age: 29, tier: "PRO", price: 32, photo: "assets/players/juve-20.jpg" },
    { no: 21, name: "Yuvraj Shankar Jadhav", pos: "MID", age: 16, tier: "PRO", price: 11, photo: "assets/players/juve-21.jpg" },
    { no: 48, name: "Gaurav Siddram La…", pos: "FWD", age: 16, tier: "JUNIORS", price: 8, photo: "assets/players/juve-48.jpg" },
    { no: 50, name: "Murhari Prakash Rathod", pos: "FWD", age: 28, tier: "ELITE", price: 28, photo: "assets/players/juve-50.jpg" },
    { no: 57, name: "Shaikh Mohammad Sh…", pos: "MID", age: 22, tier: null, price: 12, photo: "assets/players/juve-57.jpg" },
    { no: 69, name: "Shaikh Sufiyaan Shaik…", pos: "DEF", age: 20, tier: "PRO", price: 15, photo: "assets/players/juve-69.jpg" },
    { no: 70, name: "Mitanjit", pos: "DEF", age: 16, tier: "JUNIORS", price: 18, photo: "assets/players/juve-70.jpg" },
    { no: 77, name: "Qureshi Taufeeque Ab…", pos: "GK", age: 26, tier: "GOALKEEPER", price: 42, photo: "assets/players/juve-77.jpg" }
  ] },
  barca: { name: "FC BARCELONA", a: "#4d8dff", b: "#c2185b", players: [
    { no: 5, name: "Vivek Bembade", pos: "FWD", age: 27, tier: "PRO", price: 33, photo: "assets/players/barca-05.jpg" },
    { no: 12, name: "Akash Pinate", pos: "DEF", age: 32, tier: "PRO", price: 25, photo: "assets/players/barca-12.jpg" },
    { no: 19, name: "Karpude Sheriyaar Dil…", pos: "DEF", age: 22, tier: "ELITE", price: 44, photo: "assets/players/barca-19.jpg" },
    { no: 26, name: "Ajaysinh Chowhan", pos: "DEF", age: 32, tier: "ELITE", price: 44, photo: "assets/players/barca-26.jpg" },
    { no: 38, name: "Shridhar Apsingekar", pos: "MID", age: 16, tier: "JUNIORS", price: 7, photo: "assets/players/barca-38.jpg" },
    { no: 53, name: "Pratik Bidve", pos: "FWD", age: 21, tier: "ELITE", price: 35, photo: "assets/players/barca-53.jpg" },
    { no: 59, name: "Sudev Koch", pos: "GK", age: 17, tier: "GOALKEEPER", price: 10, photo: "assets/players/barca-59.jpg" },
    { no: 67, name: "Ganesha Dinkar Mule", pos: "DEF", age: 16, tier: "JUNIORS", price: 13, photo: "assets/players/barca-67.jpg" },
    { no: 73, name: "Aditya Nilkanth Rathod", pos: "MID", age: 16, tier: "PRO", price: 54, photo: "assets/players/barca-73.jpg" },
    { no: 80, name: "Deepak Waghmare", pos: "MID", age: 31, tier: "PRO", price: 34, photo: "assets/players/barca-80.jpg" }
  ] },
  psg: { name: "PARIS SAINT-GERMAIN", a: "#3b82f6", b: "#e11d2e", players: [
    { no: 1, name: "Raman Santosh Maske", pos: "GK", age: 17, tier: "GOALKEEPER", price: 31, photo: "assets/players/psg-01.jpg" },
    { no: 4, name: "Rohit Santosh Maske", pos: "DEF", age: 23, tier: "PRO", price: 23, photo: "assets/players/psg-04.jpg" },
    { no: 37, name: "Darshan Padmakar Ma…", pos: "FWD", age: 18, tier: "JUNIORS", price: 16, photo: "assets/players/psg-37.jpg" },
    { no: 40, name: "Sangharsh Anil Pendh…", pos: "MID", age: 16, tier: "JUNIORS", price: 7, photo: "assets/players/psg-40.jpg" },
    { no: 43, name: "Onkar Sunil Khandelwal", pos: "MID", age: 16, tier: "PRO", price: 40, photo: "assets/players/psg-43.jpg" },
    { no: 64, name: "Shaikh Rahmat", pos: "MID", age: 25, tier: "ELITE", price: 43, photo: "assets/players/psg-64.jpg" },
    { no: 68, name: "Hifju Jalal Sayyed", pos: "DEF", age: 24, tier: "ELITE", price: 60, photo: "assets/players/psg-68.jpg" },
    { no: 72, name: "Sai Siddheshwar Shivne", pos: "FWD", age: 16, tier: "PRO", price: 30, photo: "assets/players/psg-72.jpg" },
    { no: 74, name: "Ayan Pathan", pos: "FWD", age: 19, tier: "PRO", price: 11, photo: "assets/players/psg-74.jpg" },
    { no: 79, name: "Qureshi Rehan Abdul…", pos: "MID", age: 18, tier: "ELITE", price: 32, photo: "assets/players/psg-79.jpg" }
  ] },
  dortmund: { name: "BORUSSIA DORTMUND", a: "#fde100", b: "#f5f5f5", players: [
    { no: 9, name: "Suryawanshi Shriniva…", pos: "MID", age: 23, tier: "PRO", price: 30, photo: "assets/players/dortmund-09.jpg" },
    { no: 22, name: "Aryan Channappa Kaja…", pos: "MID", age: 16, tier: "PRO", price: 26, photo: "assets/players/dortmund-22.jpg" },
    { no: 23, name: "Ketan Ramakant Jadhav", pos: "GK", age: 17, tier: "GOALKEEPER", price: 32, photo: "assets/players/dortmund-23.jpg" },
    { no: 27, name: "Shirish Shivaji Surayw…", pos: "DEF", age: 16, tier: "PRO", price: 33, photo: "assets/players/dortmund-27.jpg" },
    { no: 32, name: "Ali Sajid Sayyed", pos: "DEF", age: 16, tier: "JUNIORS", price: 24, photo: "assets/players/dortmund-32.jpg" },
    { no: 34, name: "Milind Ramesh Kamble", pos: "DEF", age: 33, tier: "PRO", price: 25, photo: "assets/players/dortmund-34.jpg" },
    { no: 47, name: "Ishant Bhise", pos: "DEF", age: 16, tier: "JUNIORS", price: 17, photo: "assets/players/dortmund-47.jpg" },
    { no: 51, name: "Sheikh Shahrukh Abd…", pos: "MID", age: 30, tier: "ELITE", price: 13, photo: "assets/players/dortmund-51.jpg" },
    { no: 63, name: "Navid Azam Sheikh", pos: "DEF", age: 31, tier: "ELITE", price: 33, photo: "assets/players/dortmund-63.jpg" },
    { no: 76, name: "Janak Ratikant Gh…", pos: "MID", age: 32, tier: "ELITE", price: 48, photo: "assets/players/dortmund-76.jpg" }
  ] },
  milan: { name: "AC MILAN", a: "#e8112d", b: "#f1f1f1", players: [
    { no: 6, name: "Krishna Dhoot", pos: "MID", age: 28, tier: "ELITE", price: 114, photo: "assets/players/milan-06.jpg" },
    { no: 18, name: "Akshay Paphagire", pos: "MID", age: 32, tier: "PRO", price: 10, photo: "assets/players/milan-18.jpg" },
    { no: 31, name: "Aniket Amrut Bhadke", pos: "FWD", age: 26, tier: "ELITE", price: 94, photo: "assets/players/milan-31.jpg" },
    { no: 35, name: "Darshan Natwarlal Day…", pos: "DEF", age: 21, tier: "PRO", price: 10, photo: "assets/players/milan-35.jpg" },
    { no: 36, name: "Yuvraj Thakur", pos: "FWD", age: 23, tier: "PRO", price: 10, photo: "assets/players/milan-36.jpg" },
    { no: 39, name: "Kedar Pratape", pos: "GK", age: 29, tier: "GOALKEEPER", price: 10, photo: "assets/players/milan-39.jpg" },
    { no: 41, name: "Manish Santosh Katkar", pos: "MID", age: 16, tier: "JUNIORS", price: 8, photo: "assets/players/milan-41.jpg" },
    { no: 44, name: "Krishna Karle", pos: "MID", age: 32, tier: "ELITE", price: 21, photo: "assets/players/milan-44.jpg" },
    { no: 60, name: "Chitrodash Koch", pos: "MID", age: 16, tier: "PRO", price: 14, photo: "assets/players/milan-60.jpg" },
    { no: 61, name: "Vasudev Suthar", pos: "DEF", age: 17, tier: "JUNIORS", price: 7, photo: "assets/players/milan-61.jpg" }
  ] },
  madrid: { name: "REAL MADRID", a: "#f1d48a", b: "#6aa5ff", players: [
    { no: 13, name: "Shubham Sunil Sude", pos: "DEF", age: 28, tier: "PRO", price: 51, photo: "assets/players/madrid-13.jpg" },
    { no: 14, name: "Sumesh Karanje", pos: "DEF", age: 29, tier: "ELITE", price: 36, photo: "assets/players/madrid-14.jpg" },
    { no: 25, name: "Ajinkya Umapure", pos: "GK", age: 31, tier: "GOALKEEPER", price: 22, photo: "assets/players/madrid-25.jpg" },
    { no: 28, name: "Madhur", pos: "FWD", age: 25, tier: "ELITE", price: 48, photo: "assets/players/madrid-28.jpg" },
    { no: 42, name: "Rohit Jadhav", pos: "GK", age: 28, tier: "PRO", price: 25, photo: "assets/players/madrid-42.jpg" },
    { no: 55, name: "Eeshan Patankar", pos: "DEF", age: 21, tier: "PRO", price: 30, photo: "assets/players/madrid-55.jpg" },
    { no: 56, name: "Maaz Said Ustad", pos: "DEF", age: 16, tier: "JUNIORS", price: 14, photo: "assets/players/madrid-56.jpg" },
    { no: 58, name: "Venkatesh Gangadhar…", pos: "FWD", age: 16, tier: "JUNIORS", price: 11, photo: "assets/players/madrid-58.jpg" },
    { no: 65, name: "Mujtaba Karpude", pos: "MID", age: 28, tier: "PRO", price: 25, photo: "assets/players/madrid-65.jpg" },
    { no: 66, name: "Faizan Qureshi", pos: "DEF", age: 20, tier: "ELITE", price: 12, photo: "assets/players/madrid-66.jpg" }
  ] }
};
} catch (err) { console.error("LFCL: squad-data.js failed", err); }


/* ==========================================================================
   PLAYER FULL NAMES  (merged from player-names.js)
   Each part runs in its own try-block, so one problem can never stop the others.
   ========================================================================== */
try {
/* LFCL — full player names.
   The auction PDF itself cuts 21 long names with "..". Type each full name between the quotes
   (keep the quotes and the comma). Example:   2: "First Middle Last",
   Empty "" = the site shows only the complete words from the PDF (no ".."). Key = jersey number. */
window.LFCL_FULL_NAMES = {
  2: "",   // ARSENAL — PDF shows: Purushottam Sanjay K..
  3: "",   // JUVENTUS — PDF shows: VISHWAJEET VISHWA..
  8: "",   // JUVENTUS — PDF shows: AHEMADKHAN SALIM..
  9: "",   // BORUSSIA DORTMUND — PDF shows: Suryawanshi Shriniva..
  19: "",   // BARCELONA — PDF shows: Karpude Sheriyaar Dil..
  20: "",   // JUVENTUS — PDF shows: Tattapure Jafar Gausp..
  22: "",   // BORUSSIA DORTMUND — PDF shows: Aryan channappa kaja..
  27: "",   // BORUSSIA DORTMUND — PDF shows: Shirish shivaji Surayw..
  35: "",   // AC MILAN — PDF shows: Darshan natwarlal day..
  37: "",   // PARIS SAINT-GERMAIN — PDF shows: Darshan Padmakar Ma..
  40: "",   // PARIS SAINT-GERMAIN — PDF shows: Sangharsh Anil Pendh..
  46: "",   // ARSENAL — PDF shows: Rameshwar (Robin) S..
  48: "",   // JUVENTUS — PDF shows: GAURAV SIDDRAM LA..
  49: "",   // MANCHESTER UNITED — PDF shows: YASHWARDHAN NILE..
  51: "",   // BORUSSIA DORTMUND — PDF shows: Sheikh Shahrukh Abd..
  57: "",   // JUVENTUS — PDF shows: Shaikh Mohammad Sh..
  58: "",   // REAL MADRID — PDF shows: Venkatesh Gangadhar..
  69: "",   // JUVENTUS — PDF shows: Shaikh Sufiyaan Shaik..
  76: "",   // BORUSSIA DORTMUND — PDF shows: JANAK RATIKANT GH..
  77: "",   // JUVENTUS — PDF shows: Qureshi Taufeeque Ab..
  79: "",   // PARIS SAINT-GERMAIN — PDF shows: Qureshi Rehan Abdul ..
};
} catch (err) { console.error("LFCL: player-names.js failed", err); }
