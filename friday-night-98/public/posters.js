// The posters on the basement walls and the view behind the windows.
// They share one picture, assets/posters.webp (2048 x 2048). Each line is a
// place on that picture: left, bottom, width and height, as parts of 1.
window.hubPosters = {
  wedding: [0.00195, 0.71973, 0.19727, 0.27832],
  after: [0.20312, 0.71973, 0.19727, 0.27832],
  town: [0.4043, 0.72949, 0.19727, 0.26855],
  survival: [0.60547, 0.72314, 0.19141, 0.2749],
  golf: [0.80078, 0.72314, 0.19141, 0.2749],
  creek: [0.00195, 0.44727, 0.53711, 0.26855],
  tennis: [0.54297, 0.48779, 0.43945, 0.22803],
  bones: [0.00195, 0.17041, 0.41309, 0.27295],
  window: [0.00195, 0.01367, 0.99219, 0.15283],
}
// Which one hangs in which frame. The first frame keeps its Splash Force poster.
window.hubWalls = {
  leftNear: 'wedding',
  leftFar: 'after',
  backBig: 'creek',
  backLow: 'survival',
  backHigh: 'golf',
  backWide: 'tennis',
  rightMiddle: 'town',
  rightWide: 'bones',
}
