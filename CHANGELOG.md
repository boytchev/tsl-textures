# TSL Textures


## 3.0.9
* Added "Scribbles" in "scribbles.js"

## 3.0.8
* Fixed vnoise3 as in Firefox the 23-bit float mantissa is managed differently

## 3.0.7
* Added "Wool" in "wool.js"

## 3.0.6
* Upgraded to Three.js r187

## 3.0.5
* Fixed issues with translator, scaler, rotator and supersphere

## 3.0.4
* Fixed issue #26, merged PR #28

## 3.0.3
* Fixed "Protozoa" for WebGPU

## 3.0.2
* Added "Waves" in *waves.js*
* Added "Halftone" in *halftone.js*
* Added example "Halftone Flight"

## 3.0.1
* Upgraded to Three.js r183

## 3.0.0
* Improved and refactored 46 textures
* TSLFn wrapper is not needed any more, pure Fn is used
* Texture functions are reused, not multiplicated
* User-defined position as external parameter
* Fixed issue in exporting texture in Firefox
* Added example "Texture binding"

## 2.5.2
* Experimental implementation of simplified TSLFn wrapper
* Refactor prepare -> convertToNodes
* Fixed "Texture in motion" demo

## 2.5.1
* Upgraded to Three.js r181

## 2.5.0
* Added "Bricks" in *bricks.js*
* Added "Cubix flux" example

## 2.4.0
* Added "Crumpled fabric" in *crumpled-fabric.js*
* Added "Roman paving" in *roman-paving.js*
* Added "Isolayers" in *isolayers.js*
* Added "Turbulent smoke" in *turbulent-smoke.js*
* Added "Caustics" in *caustics.js*

## 2.3.0
* Added "Darth Maul" in *darth-maul.js*
* Added "Brain" in *brain.js*
* Added "Static noise" in *static-noise.js*
* Added "Circle decor" in *circle-decor.js*
* Added "Reticular veins" in *reticular-veins.js*

## 2.2.1
* Property `length` changed to `lengths` to avoid Fn shadowing

## 2.2.0
* Upgraded to Three.js r180

## 2.1.2
* Upgraded to Three.js r178

## 2.1.1
* Fixed issue #17 for Vite (@kotonefami)

## 2.1.0
* Export for non-seamless not-equirectangular textures

## 2.0.2
* Added layouts to some TSL functions

## 2.0.1
* Upgraded to Three.js r175

## 2.0.0
* All textures served via one tsl-textures.js file from dist

## 1.12.0
* Refactored Clouds

## 1.11.0
* Upgraded to Three.js r174
* Merged PR from Mark Roland that fixes NPM usage (@markroland)

## 1.10.0
* Upgraded to Three.js r173
* Default texture properties are not required in user's code

## 1.9.0
* Updated to Three.js r172

## 1.8.0
* Added "Runny eggs" in *runny-eggs.js*

## 1.7.0
* Added "Rough clay" in *rough-clay.js*

## 1.6.0
* Added "Watermelon" in *watermelon.js*
* Added "Supersphere" in *supersphere.js*

## 1.5.0
* Updated to Three.js r171

## 1.4.2
* Recovered original texture pattern for Dyson sphere

## 1.4.1
* Fix for issue #6 Protozoa demo broken due to incorrect smoothstep usage

## 1.4.0
* Added "Translator" in *translator.js*

## 1.3.0
* Added "Scaler" in *scaler.js*

## 1.2.0
* Converted to r168

## 1.1.0
* Added "Rotator" in *rotator.js*

## 1.0.0
* Converted to r167 and *three.webgpu.js*

## 0.21.0
* Added "Dalmatian spots" in *dalmatian-spots.js*

## 0.20.0
* Added "Karst rock" in *karst-rock.js*

## 0.19.1
* Added "Example Protozoa" in *example-protozoa.js*

## 0.19.0
* Added "Protozoa" in *protozoa.js*

## 0.18.0
* Added "Rust" in *rust.js*

## 0.17.0
* Added "Processed wood" in *processed-wood.js*

## 0.16.0
* Added "Gas giant" in *gas-giant.js*

## 0.15.0
* Added "Tiger fur" in *tiger-fur.js*

## 0.14.0
* Added "Dyson sphere" in *dyson-sphere.js*

## 0.13.0
* Added "Cork" in *cork.js*

## 0.12.0
* Added "Voronoi cells" in *voronoi-cells.js*

## 0.11.0
* Added "Wood" in *wood.js*

## 0.10.0
* Added "Circles" in *circles.js*

## 0.9.1
* Removed the custom mod() from *tsl-utils.js* as there is mod() in TSL

## 0.9.0
* Added "Water drops" in *water-drops.js*

## 0.8.0
* Added "Concrete" in *concrete.js*
* Support for TSL normal maps

## 0.7.0
* Added "Polka dots" in "polka-dots.js"

## 0.6.0
* Added "Planet" in "planet.js"

## 0.5.0
* Added Neon lights in *neon-lights.js*
* Added Scepter head in *scepter-head.js*
* Added Scream in *scream.js*
* Added Grid in *grid.js*

## 0.4.0
* Added Simplex noise in *simplex-noise.js*
* Added Photosphere in *photosphere.js*
* Added Satin in *satin.js*
* Added Clouds in *clouds.js*

## 0.3.0
* Added Cave Art in *cave-art.js*
* Added Zebra Lines in *zebra-lines.js*
* Added Stars in *stars.js*
* Added Entangled in *entangled.js*
* Added spherical(...) to *tsl-utils.js*

## 0.2.0
* Added Camouflage in *camouflage.js*
* Added Isolines in *isolines.js*
* Added Marble in *marble.js*

## 0.1.1
* Reduced package size by removing unnecessary files

## 0.1.0
* Added first prototype of Fordite texture in *fordite.js*
