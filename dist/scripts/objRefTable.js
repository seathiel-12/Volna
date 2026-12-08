const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Keyboard,
		C3.Plugins.Sprite,
		C3.Behaviors.Platform,
		C3.Behaviors.scrollto,
		C3.Plugins.TiledBg,
		C3.Behaviors.solid,
		C3.Plugins.Keyboard.Cnds.IsKeyDown,
		C3.Plugins.Sprite.Cnds.IsBoolInstanceVarSet,
		C3.Plugins.Sprite.Cnds.CompareFrameTag,
		C3.Plugins.Sprite.Acts.SetAnim,
		C3.Plugins.Sprite.Acts.SetX,
		C3.Plugins.Sprite.Exps.X,
		C3.Plugins.Keyboard.Cnds.OnKey,
		C3.Behaviors.Platform.Acts.SimulateControl,
		C3.Behaviors.Platform.Cnds.IsJumping,
		C3.Plugins.Sprite.Cnds.IsAnimPlaying,
		C3.Plugins.Sprite.Cnds.CompareFrame,
		C3.Plugins.Sprite.Acts.ToggleBoolInstanceVar,
		C3.Plugins.Sprite.Cnds.OnAnimFinished
	];
};
self.C3_JsPropNameTable = [
	{Clavier: 0},
	{hasTurned: 0},
	{Plateforme: 0},
	{DéfilerVers: 0},
	{Plateforme2: 0},
	{Wolf: 0},
	{Solide: 0},
	{ArrièreplanRépété2: 0},
	{ArrièreplanRépété: 0}
];

self.InstanceType = {
	Clavier: class extends self.IInstance {},
	Wolf: class extends self.ISpriteInstance {},
	ArrièreplanRépété2: class extends self.ITiledBackgroundInstance {},
	ArrièreplanRépété: class extends self.ITiledBackgroundInstance {}
}