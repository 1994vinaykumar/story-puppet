module.exports=[
 {frames:225,layout:'receive',subject:'stripes',action:'open',title:'Leo at the lighthouse',note:'The sender and receiver need the same rules.'},
 {frames:225,layout:'wire',subject:'stripes',action:'flag',title:'One bit tells Leo how to read',note:'Read the marker first.'},
 {frames:225,layout:'wire',subject:'stripes',action:'send',title:'Send the stripes in groups',note:'1 marker + 32 data bits = 33 bits'},
 {frames:225,layout:'receive',subject:'stripes',action:'decode',title:'Rebuild the stripes',note:'Read the color. Add one. Fill the row.'},
 {frames:225,layout:'wire',subject:'checker',action:'send',title:'Send the checkerboard plain',note:'1 marker + 64 data bits = 65 bits'},
 {frames:225,layout:'ledger',subject:'stripes',action:'sum',title:'Two pictures, two choices',note:'Both markers are included.'},
 {frames:225,layout:'ledger',subject:'checker',action:'saved',title:'The same 128 lamps',note:'Every pixel comes back exactly.'},
 {frames:225,layout:'receive',subject:'checker',action:'decode',title:'Run-length encoding',note:'Count long runs. Check the cost first.'}
]
