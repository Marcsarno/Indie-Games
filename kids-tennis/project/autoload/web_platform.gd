extends Node
## Browser details the game needs: the iPhone safe area, in viewport units. Autoload: WebPlatform.

signal insets_changed

var top := 0.0
var bottom := 0.0

const _JS := """
(function(){
  var d = document.getElementById('safe-probe');
  if (!d) {
    d = document.createElement('div'); d.id = 'safe-probe';
    d.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;' +
      'padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom);';
    document.body.appendChild(d);
  }
  var s = getComputedStyle(d);
  return (parseFloat(s.paddingTop) || 0) + ',' + (parseFloat(s.paddingBottom) || 0) + ',' + window.innerHeight;
})()
"""


func _ready() -> void:
	get_viewport().size_changed.connect(_update)
	_update()


func _update() -> void:
	if not OS.has_feature("web"):
		return
	var r: Variant = JavaScriptBridge.eval(_JS, true)
	if not (r is String):
		return
	var p := (r as String).split(",")
	if p.size() != 3 or float(p[2]) <= 0.0:
		return
	var k := get_viewport().get_visible_rect().size.y / float(p[2])
	top = float(p[0]) * k
	bottom = float(p[1]) * k
	insets_changed.emit()
