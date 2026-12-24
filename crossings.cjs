// Run from the Phaser checkout after npm ci. No test file changes needed.
const path = require('path');
const src = path.resolve('src/physics/arcade');
const World = require(src+'/World');
const Body = require(src+'/Body');
const StaticBody = require(src+'/StaticBody');
function createWorld(config) { return new World({sys:{scale:{width:800,height:600}}},config); }
function crossSeam (sideways, step, top, fps, reversed)
        {
            var world = createWorld({ gravity: sideways ? { x: 700 } : { y: 700 } });
            var player = new Body(world);
            var first = new StaticBody(world);
            var second = new StaticBody(world);
            world.setFPS(fps);

            player.setSize(sideways ? 300 : 80, sideways ? 80 : 300);
            player.reset(sideways ? top - 303 : 160, sideways ? 160 : top - 303);
            player.setVelocity(sideways ? 0 : 300, sideways ? 300 : 0);
            world.add(player);

            first.position.set(sideways ? top : 0, sideways ? 0 : top);
            second.position.set(sideways ? top - step : 400, sideways ? 400 : top - step);
            first.setSize(sideways ? 100 : 400, sideways ? 400 : 100);
            second.setSize(first.width, first.height);
            world.addCollider(player, reversed ? [ second, first ] : [ first, second ]);

            for (var i = 0; i < fps * 0.75; i++)
            {
                world.update(i * 1000 / fps, 1000 / fps);
            }

            return player;
        }
for (const fps of [60,120,144]) for (const sideways of [false,true]) for (const reversed of [false,true]) {
 let stops=0, errors=0;
 for(let i=1;i<=600;i++) {
  const b=crossSeam(sideways,0,i/10,fps,reversed);
  if((sideways?b.bottom:b.right)<=400)stops++;
  if((sideways?b.velocity.y:b.velocity.x)!==300)errors++;
 }
 console.log({fps,sideways,reversed,stops,errors});
}
