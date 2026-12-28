module.exports=[
 {frames:225,layout:'strip',subject:'stripes',action:'extra',title:'Count only the extras',note:'Start at zero for the first lamp.'},
 {frames:225,layout:'packet',subject:'single',action:'encode',title:'A run of one',note:'No extras needed. The length bits are 000.'},
 {frames:225,layout:'packet',subject:'stripes',action:'encode',title:'Eight bright lamps',note:'1 means bright. 111 means seven more.'},
 {frames:225,layout:'packet',subject:'stripes',action:'dark',title:'Eight dark lamps',note:'Only the color bit changes.'},
 {frames:225,layout:'grid',subject:'stripes',action:'rows',title:'One group per stripe',note:'Reset at the start of each row.'},
 {frames:225,layout:'compare',subject:'stripes',action:'score',title:'The shortcut works',note:'64 bits become 32. Now try the checkerboard.'},
 {frames:225,layout:'strip',subject:'checker',action:'change',title:'Every lamp changes color',note:'Each run is just one lamp long.'},
 {frames:225,layout:'compare',subject:'checker',action:'score',title:'The shortcut backfires',note:'Four times the plain message!'}
]
