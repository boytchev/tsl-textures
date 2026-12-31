
//	TSL-Textures: Wool
//
//  This is a 3D wool texture inspired by 2D wool of @lumiey
//  (https://fragcoord.xyz/s/pxmcvnpc)
//
//  Part of the 3D math has been fixed by Gemini (December 2026)



import { Color } from "three";
import { add, dot, exp, float, floor, Fn, fract, Loop, max, mix, mul, positionLocal, vec3, vec4 } from 'three/tsl';
import { vnoise3 } from './tsl-utils.js';



var defaults = {
	$name: 'Wool',

	position: positionLocal,
	scale: 2,
	rough: 5,
	//bump: 0.1,
	fray: 0,

	color: new Color( 'linen' ),
	background: new Color( 'dimgray' ),

	seed: 0,
};



// 3D Perlin noise returning vec4( value, dN/dx, dN/dy, dN/dz )
var perlinDerivative = Fn( ([ p ]) => {

	var i = floor( p ).toVar(),
		f = fract( p ).toVar();

	var u = mul( f, f, f, f.mul( f.mul( 6 ).sub( 15 ) ).add( 10 ) ).toVar(),
		du = mul( 30, f, f, f.mul( f.sub( 2 ) ).add( 1 ) ).toVar();

	// 8 corner gradients
	var ga = vnoise3( i.add( vec3( 0, 0, 0 ) ) ).toVar(),
		gb = vnoise3( i.add( vec3( 1, 0, 0 ) ) ).toVar(),
		gc = vnoise3( i.add( vec3( 0, 1, 0 ) ) ).toVar(),
		gd = vnoise3( i.add( vec3( 1, 1, 0 ) ) ).toVar(),
		ge = vnoise3( i.add( vec3( 0, 0, 1 ) ) ).toVar(),
		gf = vnoise3( i.add( vec3( 1, 0, 1 ) ) ).toVar(),
		gg = vnoise3( i.add( vec3( 0, 1, 1 ) ) ).toVar(),
		gh = vnoise3( i.add( vec3( 1, 1, 1 ) ) ).toVar();

	// corner projections
	var va = dot( ga, f.sub( vec3( 0, 0, 0 ) ) ).toVar(),
		vb = dot( gb, f.sub( vec3( 1, 0, 0 ) ) ).toVar(),
		vc = dot( gc, f.sub( vec3( 0, 1, 0 ) ) ).toVar(),
		vd = dot( gd, f.sub( vec3( 1, 1, 0 ) ) ).toVar(),
		ve = dot( ge, f.sub( vec3( 0, 0, 1 ) ) ).toVar(),
		vf = dot( gf, f.sub( vec3( 1, 0, 1 ) ) ).toVar(),
		vg = dot( gg, f.sub( vec3( 0, 1, 1 ) ) ).toVar(),
		vh = dot( gh, f.sub( vec3( 1, 1, 1 ) ) ).toVar();

	// trilinear interpolation coefficients
	var k0 = va,
		k1 = vb.sub( va ),
		k2 = vc.sub( va ),
		k3 = ve.sub( va ),
		k4 = va.sub( vb ).sub( vc ).add( vd ),
		k5 = va.sub( vc ).sub( ve ).add( vg ),
		k6 = va.sub( vb ).sub( ve ).add( vf ),
		k7 = va.negate().add( vb ).add( vc ).sub( vd ).add( ve ).sub( vf ).sub( vg ).add( vh );

	var g0 = ga,
		g1 = gb.sub( ga ),
		g2 = gc.sub( ga ),
		g3 = ge.sub( ga ),
		g4 = ga.sub( gb ).sub( gc ).add( gd ),
		g5 = ga.sub( gc ).sub( ge ).add( gg ),
		g6 = ga.sub( gb ).sub( ge ).add( gf ),
		g7 = ga.negate().add( gb ).add( gc ).sub( gd ).add( ge ).sub( gf ).sub( gg ).add( gh );

	var value = add(
		k0,
		k1.mul( u.x ),
		k2.mul( u.y ),
		k3.mul( u.z ),
		k4.mul( u.x, u.y ),
		k5.mul( u.y, u.z ),
		k6.mul( u.z, u.x ),
		k7.mul( u.x, u.y, u.z )
	);

	var deriv = add(
		g0,
		g1.mul( u.x ),
		g2.mul( u.y ),
		g3.mul( u.z ),
		g4.mul( u.x, u.y ),
		g5.mul( u.y, u.z ),
		g6.mul( u.z, u.x ),
		g7.mul( u.x, u.y, u.z ),
		du.mul( add(
			vec3( k1, k2, k3 ),
			vec3( k4, k5, k6 ).mul( u.yzx ),
			vec3( k6, k4, k5 ).mul( u.zxy ),
			vec3( k7 ).mul( u.yzx, u.zxy )
		) )
	);

	return vec4( value, deriv );

} ).setLayout( {
	name: 'perlinDerivative',
	type: 'vec4',
	inputs: [ { name: 'p', type: 'vec3' } ]
} );



// 3D fractal using the 3D gradient
var fractal_wool = Fn( ([ p, octaves, fray ]) => {

	var pos = p.toVar(),
		sum = vec3( 0.0 ).toVar(),
		weight = float( 0.0 ).toVar(),
		a = float( 1.0 ).toVar(),
		f = fray.mul( 2 ).add( 1.9 );

	Loop( octaves, () => {

		var drv = perlinDerivative( pos ).yzw;
		sum.addAssign( a.mul( drv ) );
		weight.addAssign( a );
		a.mulAssign( 0.5 );
		pos.mulAssign( f );

	} );

	var height = sum.div( weight ).abs().toVar();

	return max( height.x, height.y, height.z );

} ).setLayout( {
	name: 'fractal_wool',
	type: 'float',
	inputs: [
		{ name: 'p', type: 'vec3' },
		{ name: 'octaves', type: 'int' },
		{ name: 'fray', type: 'float' },
	]
} );



var woolRaw = Fn( ([ position, scale, rough, fray, color, background, /*bump,*/ seed ]) => {

	var pos = position.mul( exp( scale ) ).add( seed ).toVar(),
		k = fractal_wool( pos, rough, fray ).toVar();

	return mix( background, color, k ).mul( k.smoothstep( -1, 1 ) );

} ).setLayout( {
	name: 'woolRaw',
	type: 'vec3',
	inputs: [
		{ name: 'position', type: 'vec3' },
		{ name: 'scale', type: 'float' },
		{ name: 'rougn', type: 'int' },
		{ name: 'fray', type: 'float' },
		{ name: 'color', type: 'vec3' },
		{ name: 'background', type: 'vec3' },
		//		{ name: 'bump', type: 'float' },
		{ name: 'seed', type: 'float' },
	] }
);


/*
var woolNormalRaw = Fn( ([ position, scale, rough, fray, / *color, background,* / bump, seed ]) => {

	var pos = position.mul( exp( scale ) ).add( seed ).toVar(),
		EPS = 0.01;

	var h  = fractal_wool( pos, rough, fray ).toVar(),
		hx = fractal_wool( pos.add( vec3( EPS, 0, 0 ) ), rough, fray ).sub( h ),
		hy = fractal_wool( pos.add( vec3( 0, EPS, 0 ) ), rough, fray ).sub( h ),
		hz = fractal_wool( pos.add( vec3( 0, 0, EPS ) ), rough, fray ).sub( h );

	// 3D gradient of the scalar wool field in local space
	var grad = vec3( hx, hy, hz ).div( EPS ).toVar();

	// project gradient onto the surface tangent plane
	var tangentGrad = grad.sub( normalLocal.mul( grad.dot( normalLocal ) ) );

	// perturb normalLocal and convert to view space for material.normalNode
	return transformNormalToView( normalLocal.sub( tangentGrad.mul( bump ) ).normalize( ) );

} ).setLayout( {
	name: 'woolNormalRaw',
	type: 'vec3',
	inputs: [
		{ name: 'position', type: 'vec3' },
		{ name: 'scale', type: 'float' },
		{ name: 'rough', type: 'int' },
		{ name: 'fray', type: 'float' },
//		{ name: 'color', type: 'vec3' },
//		{ name: 'background', type: 'vec3' },
		{ name: 'bump', type: 'float' },
		{ name: 'seed', type: 'float' },
	] }
);
*/


function wool( params={} ) {

	var { position, scale, rough, fray, color, background, /*bump,*/ seed } = { ...defaults, ...params };

	return woolRaw( position, scale, rough, fray, color, background, /*bump,*/ seed );

}


/*
wool.normal = function ( params={} ) {

	var { position, scale, rough, fray, / *color, background,* / bump, seed } = { ...defaults, ...params };

	return woolNormalRaw( position, scale, rough, fray, / *color, background,* / bump, seed );

};
*/


wool.defaults = defaults;



export { wool };
