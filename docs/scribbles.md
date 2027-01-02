<img class="logo" src="../assets/logo/logo.png">


# TSL Textures


## Wool

This texture draws random strokes on the surface of a mesh. Click on a snapshot to open
it online.

<p class="gallery">

	<a class="style-block nocaption" href="../online/scribbles.html?scale=2&amplitude=0.5&frequency=5&thickness=0.2&blur=0.3&levels=8&levelsVariation=0.2&colorVariation=1&color=1644912&background=16777215&seed=0">
		<img src="images/scribbles-1.png">
	</a>

	<a class="style-block nocaption" href="../online/scribbles.html?scale=2.356&amplitude=0.87&frequency=16.6&thickness=0.9&blur=0.3&levels=18&levelsVariation=0.2&colorVariation=0.64&color=65404&background=16777215&seed=0">
		<img src="images/scribbles-2.png">
	</a>

	<a class="style-block nocaption" href="../online/scribbles.html?scale=3.28&amplitude=0.15&frequency=11.4&thickness=0.34&blur=0&levels=9&levelsVariation=0.2&colorVariation=0&color=16777215&background=0&seed=9412">
		<img src="images/scribbles-3.png">
	</a>

</p>


### Code example

```js
import { scribbles } from "tsl-textures";
model.material.colorNode = scribbles ( {
	scale: 2,
	amplitude: 0.5,
	frequency: 5,
	thickness: 0.2,
	blur: 0.3,
	levels: 8,
	levelsVariation: 0.2,
	colorVariation: 1,
	color: new THREE.Color(1644912),
	background: new THREE.Color(16777215),
	seed: 0
} );
```


### Parameters

* `position` &ndash; coordinates used to map texture, default is TSL `positionLocal` node
* `scale` &ndash; level of details of the pattern, higher value generates finer details, [0, 4]
* `amplitude` &ndash; wave size of stroke, 0 is for completely flat strokes, [0,1]
* `frequency` &ndash; wave frequences, affecting the numner of curves in a stroke, [0,20]
* `thickness` &ndash; relativethickness of strokes, [0,1]
* `blur` &ndash; blur factor of stroke contours, [0,1]
* `levels` &ndash; number of overlapping levels of strokes (aka octaves), [1,25]
* `levelsVariation` &ndash; downscaling factor between two levels, [0,1]
* `color` &ndash; color of the scribbles
* `colorVariation` &ndash; monochrome-to-color factor, [0,1]
* `background` &ndash; color of the background
* `seed` &ndash; number for the random generator, each value generates specific pattern


### Online generator

[online/scribbles.html](../online/scribbles.html)


### Source

[src/scribbles.js](https://github.com/boytchev/tsl-textures/blob/main/src/scribbles.js)


		
<div class="footnote">
	<a href="../">Home</a>
</div>