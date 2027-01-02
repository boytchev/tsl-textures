
//	TSL-Textures: Scribbles
//
//  This is a 3D scribbles texture inspired by 2D scratch of @lumiey
//  (https://fragcoord.xyz/s/pxmcvnpc)
//
//  Part of the 3D math has been fixed by Gemini (January 2027)



import { Color } from "three";
import { exp, float, Fn, Loop, mat3, mix, positionLocal, smoothstep, vec3, vec4 } from 'three/tsl';
import { vnoise3 } from './tsl-utils.js';



var defaults = {
	$name: 'Scribbles',

	position: positionLocal,
	scale: 2,
	amplitude: 0.5,
	frequency: 5,
	thickness: 0.2,
	blur: 0.3,
	levels: 8,
	levelsVariation: 0.2,
	colorVariation: 1,

	color: new Color( 'midnightblue' ),
	background: new Color( 'white' ),

	seed: 0,
};




var scrib = Fn( ([ pos, f, amplitude, frequency, thickness ]) => {

	var p = pos.toVar();
	var i = p.floor().toVar();
	var h = vnoise3( i ).toVar();

	p.assign( p.sub( i ).mul( 2 ).sub( 1 ) );

	var wallDist = float( 1.0 ).sub( p.abs() ).clamp( 0.0, 1.0 ).toVar();
	var tipTaper = smoothstep( 0.0, 0.25, wallDist.x.min( wallDist.y ).min( wallDist.z ) ).toVar();
	var x_thickness = thickness.mul( tipTaper, amplitude.exp() ).toVar();
	var x_f = f.mul( tipTaper ).add( 1e-5 ).toVar();

	p.assign( h.x.add( h.y ).cos().mul( p ).add( h.x.add( h.y ).sin().mul( vec3( p.y.negate(), p.z, p.x ) ) ) );
	p.addAssign( h.x.sub( h.y ).sin() );

	var x = ( p.x.sub( p.y.mul( frequency ).add( h.x, h.z ).cos().mul( amplitude ) ) ).abs().toVar();

	x.assign( smoothstep( x_thickness.add( x_f ), x_thickness.sub( x_f ), x ) );

	x.mulAssign( p.y.mul( 0.5 ).add( 0.5 )/*.clamp(0.0, 1.0)*/ );

	return vec4( h.add( 1 ).div( 2 ), x );

} ).setLayout( {
	name: 'scrib',
	type: 'vec4',
	inputs: [
		{ name: 'pos', type: 'vec3' },
		{ name: 'f', type: 'float' },
		{ name: 'amplitude', type: 'float' },
		{ name: 'frequency', type: 'float' },
		{ name: 'thickness', type: 'float' },
	]
} );



var scribblesRaw = Fn( ([ position, scale, amplitude, frequency, thickness, blur, levels, levelsVariation, colorVariation, color, background, seed ]) => {

	var pos = position.mul( exp( scale.sub( 2.0 ) ) ).add( seed.mod( 100.0 ) ).toVar();

	var x_thickness = thickness.div( 10 ).toVar();
	var finalColor = background.toVar();
	var w = pos.fwidth().length().mul( blur.add( 0.01 ), 10 ).toVar();

	var levelScale = levelsVariation.div( 3 ).add( 1 ).toVar();

	Loop( levels, () => {

		var s = scrib( pos, w, amplitude, frequency, x_thickness );
		finalColor.assign( mix( finalColor, mix( color, s.rgb, colorVariation ), s.w ) );

		pos.assign( pos.mul( mat3(
			0.8561012575267275, 0.3399827960512841, -0.39159464219882845, -0.21136279850899112, 0.8339818948920658, 0.510383811903494, 0.4997337484127309, -0.3539098021545898, 0.7905624052758776
		).mul( levelScale ) ).sub( 12.31 ) );
		w.mulAssign( levelScale );

	} );

	return finalColor;

} ).setLayout( {
	name: 'scribblesRaw',
	type: 'vec3',
	inputs: [
		{ name: 'position', type: 'vec3' },
		{ name: 'scale', type: 'float' },
		{ name: 'amplitude', type: 'float' },
		{ name: 'frequency', type: 'float' },
		{ name: 'thickness', type: 'float' },
		{ name: 'blur', type: 'float' },
		{ name: 'levels', type: 'int' },
		{ name: 'levelVariation', type: 'float' },
		{ name: 'colorVariation', type: 'float' },
		{ name: 'color', type: 'vec3' },
		{ name: 'background', type: 'vec3' },
		{ name: 'seed', type: 'float' },
	]
} );



function scribbles( params={} ) {

	var { position, scale, amplitude, frequency, thickness, blur, levels, levelsVariation, colorVariation, color, background, seed } = { ...defaults, ...params };

	return scribblesRaw( position, scale, amplitude, frequency, thickness, blur, levels, levelsVariation, colorVariation, color, background, seed );

}



scribbles.defaults = defaults;



export { scribbles };
