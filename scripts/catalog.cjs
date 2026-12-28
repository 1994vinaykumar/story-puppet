// The renderer and catalogue tests share this list. Each scene accepts seconds.
module.exports={
 ...require('./scenes.cjs'),
 court:require('./court.cjs'),
 signal:require('./signal.cjs'),
 ...require('./journey.cjs'),
 ...require('./nightline.cjs'),
 relay:require('./relay.cjs'),
 hatch:require('./hatch.cjs')
}
