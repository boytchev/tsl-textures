<img class="logo" src="../assets/logo/logo.png">


# TSL Textures


## Wool

This texture recreates an wool cloth with random threads. Click on a snapshot to open
it online.

<p class="gallery">

	<a class="style-block nocaption" href="../online/wool.html?scale=2&rough=5&fray=0&color=16445670&background=6908265&seed=0">
		<img src="images/wool-1.png">
	</a>

	<a class="style-block nocaption" href="../online/wool.html?scale=0.4&rough=6&fray=0.57&color=16767917&background=11158853&seed=1130">
		<img src="images/wool-2.png">
	</a>

	<a class="style-block nocaption" href="../online/wool.html?scale=2.44&rough=1&fray=0&color=51199&background=0&seed=1130">
		<img src="images/wool-3.png">
	</a>

</p>


### Code example

```js
import { wool } from "tsl-textures";
model.material.colorNode = wool ( {
	scale: 2,
	rough: 5,
	fray: 0,
	color: new THREE.Color(16445670),
	background: new THREE.Color(6908265),
	seed: 0
} );
```


### Parameters

* `position` &ndash; coordinates used to map texture, default is TSL `positionGeometry` node
* `scale` &ndash; level of details of the pattern, higher value generates finer details, [0, 4]
* `rough` &ndash; roughness of wool, wool features appear at 4, [1,7]
* `fray` &ndash; the fray factor for wool threads, [0,1]
* `color` &ndash; color of the wool
* `background` &ndash; color of the dark side of the wool
* `seed` &ndash; number for the random generator, each value generates specific pattern


### Online generator

[online/wool.html](../online/wool.html)


### Source

[src/wool.js](https://github.com/boytchev/tsl-textures/blob/main/src/wool.js)


		
<div class="footnote">
	<a href="../">Home</a>
</div>