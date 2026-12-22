using UnityEngine;
using UnityEngine.InputSystem;
using UnityEngine.InputSystem.EnhancedTouch;
using UnityEngine.UI;
using ETouch = UnityEngine.InputSystem.EnhancedTouch.Touch;

/// Drag anywhere on the left to move, tap the button on the right to jump. Keyboard: WASD/arrows + space.
public class TouchTest : MonoBehaviour
{
    public Transform robot, cam;
    public RectTransform stickBase, stickKnob, jumpButton;
    public Text label;
    public Transform[] stars;

    int stickId = -1, score;
    Vector2 stickOrigin, move;
    float velY, fps = 60;
    Vector3 camOffset;

    void OnEnable() { EnhancedTouchSupport.Enable(); TouchSimulation.Enable(); }
    void OnDisable() { TouchSimulation.Disable(); EnhancedTouchSupport.Disable(); }
    void Start() { camOffset = cam.position - robot.position; stickBase.gameObject.SetActive(false); }

    void Update()
    {
        bool jump = false;
        float radius = Mathf.Min(Screen.width, Screen.height) * 0.14f;
        bool stickHeld = false;
        foreach (var t in ETouch.activeTouches)
        {
            bool began = t.phase == UnityEngine.InputSystem.TouchPhase.Began;
            if (began && RectTransformUtility.RectangleContainsScreenPoint(jumpButton, t.screenPosition)) { jump = true; continue; }
            if (began && stickId == -1 && t.screenPosition.x < Screen.width * 0.6f)
            {
                stickId = t.touchId; stickOrigin = t.screenPosition; stickBase.position = stickOrigin;
                stickBase.gameObject.SetActive(true);
            }
            if (t.touchId == stickId && !t.ended)
            {
                stickHeld = true;
                move = Vector2.ClampMagnitude((t.screenPosition - stickOrigin) / radius, 1);
                stickKnob.position = stickOrigin + move * radius;
            }
        }
        if (!stickHeld) { stickId = -1; move = Vector2.zero; stickBase.gameObject.SetActive(false); }

        var k = Keyboard.current;
        if (k != null)
        {
            var key = new Vector2((k.dKey.isPressed || k.rightArrowKey.isPressed ? 1 : 0) - (k.aKey.isPressed || k.leftArrowKey.isPressed ? 1 : 0),
                                  (k.wKey.isPressed || k.upArrowKey.isPressed ? 1 : 0) - (k.sKey.isPressed || k.downArrowKey.isPressed ? 1 : 0));
            if (key != Vector2.zero) move = key.normalized;
            jump |= k.spaceKey.wasPressedThisFrame;
        }

        float dt = Mathf.Min(Time.deltaTime, 0.05f);
        var p = robot.position;
        var dir = new Vector3(move.x, 0, move.y);
        p += dir * (6 * dt);
        p.x = Mathf.Clamp(p.x, -9, 9); p.z = Mathf.Clamp(p.z, -9, 9);
        if (jump && p.y <= 0.001f) velY = 8;
        velY -= 20 * dt; p.y += velY * dt;
        if (p.y <= 0) { p.y = 0; velY = 0; }
        robot.position = p;
        if (dir.sqrMagnitude > 0.01f) robot.rotation = Quaternion.Slerp(robot.rotation, Quaternion.LookRotation(dir), 12 * dt);
        cam.position = Vector3.Lerp(cam.position, p + camOffset, 6 * dt);

        foreach (var s in stars)
        {
            s.Rotate(0, 120 * dt, 0, Space.World);
            if ((s.position - (p + Vector3.up)).sqrMagnitude < 1.7f)
            {
                score++;
                s.position = new Vector3(Random.Range(-8f, 8f), 1, Random.Range(-8f, 8f));
            }
        }
        fps = Mathf.Lerp(fps, 1 / Mathf.Max(Time.unscaledDeltaTime, 0.001f), 0.05f);
        label.text = $"Cubes: {score}\n{fps:0} fps";
    }
}
