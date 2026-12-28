// The renderer and catalogue tests share this list. Each scene accepts seconds.
module.exports={
 'pixel-post':require('../examples/pixel-post/episode.cjs'),
 ...require('./scenes.cjs'),
 court:require('./court.cjs'),
 signal:require('./signal.cjs'),
 ...require('./journey.cjs'),
 ...require('./nightline.cjs'),
 relay:require('./relay.cjs'),
 hatch:require('./hatch.cjs')
}
