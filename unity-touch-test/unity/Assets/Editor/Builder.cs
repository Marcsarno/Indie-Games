using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.Rendering;
using UnityEngine.Rendering.Universal;
using UnityEngine.UI;

/// unity-editor -batchmode -nographics -quit -projectPath . -buildTarget WebGL -executeMethod Builder.BuildWeb
public static class Builder
{
    static Material Mat(string name, Color c, float glow = 0)
    {
        string path = $"Assets/Generated/{name}.mat";
        var m = new Material(Shader.Find("Universal Render Pipeline/Lit")) { color = c };
        m.SetFloat("_Smoothness", 0.35f);
        if (glow > 0) { m.EnableKeyword("_EMISSION"); m.SetColor("_EmissionColor", c * glow); m.globalIlluminationFlags = MaterialGlobalIlluminationFlags.None; }
        AssetDatabase.CreateAsset(m, path); return m;
    }
    static GameObject Prim(PrimitiveType t, Vector3 pos, Vector3 scale, Material m)
    {
        var g = GameObject.CreatePrimitive(t); g.transform.position = pos; g.transform.localScale = scale;
        g.GetComponent<Renderer>().sharedMaterial = m; return g;
    }
    static RectTransform Disc(Transform parent, string name, float size, Color c, Sprite s)
    {
        var g = new GameObject(name, typeof(Image)); g.transform.SetParent(parent, false);
        var i = g.GetComponent<Image>(); i.sprite = s; i.color = c; i.raycastTarget = false;
        i.rectTransform.sizeDelta = Vector2.one * size; return i.rectTransform;
    }
    static Text Label(Transform parent, string text, int size, TextAnchor a)
    {
        var g = new GameObject("Text", typeof(Text)); g.transform.SetParent(parent, false);
        var t = g.GetComponent<Text>(); t.font = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
        t.text = text; t.fontSize = size; t.alignment = a; t.color = Color.white; t.raycastTarget = false; return t;
    }

    static void MakeScene()
    {
        AssetDatabase.DeleteAsset("Assets/Generated"); AssetDatabase.CreateFolder("Assets", "Generated");
        var rd = ScriptableObject.CreateInstance<UniversalRendererData>();
        AssetDatabase.CreateAsset(rd, "Assets/Generated/Renderer.asset");
        var urp = UniversalRenderPipelineAsset.Create(rd); urp.msaaSampleCount = 4; urp.shadowDistance = 35;
        AssetDatabase.CreateAsset(urp, "Assets/Generated/URP.asset");
        GraphicsSettings.defaultRenderPipeline = urp; 
        for (int q = 0; q < QualitySettings.names.Length; q++) { QualitySettings.SetQualityLevel(q, false); QualitySettings.renderPipeline = urp; }

        // Round white sprite for the controls.
        var tex = new Texture2D(128, 128, TextureFormat.RGBA32, false);
        for (int y = 0; y < 128; y++) for (int x = 0; x < 128; x++)
            tex.SetPixel(x, y, new Color(1, 1, 1, Mathf.Clamp01(63 - Vector2.Distance(new Vector2(x, y), Vector2.one * 63.5f))));
        File.WriteAllBytes("Assets/Generated/disc.png", tex.EncodeToPNG());
        AssetDatabase.ImportAsset("Assets/Generated/disc.png");
        var ti = (TextureImporter)AssetImporter.GetAtPath("Assets/Generated/disc.png");
        ti.textureType = TextureImporterType.Sprite; ti.spriteImportMode = SpriteImportMode.Single; ti.SaveAndReimport();
        var disc = AssetDatabase.LoadAssetAtPath<Sprite>("Assets/Generated/disc.png");

        var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
        RenderSettings.ambientMode = AmbientMode.Flat; RenderSettings.ambientLight = new Color(.55f, .6f, .72f);
        var sun = new GameObject("Sun", typeof(Light)).GetComponent<Light>();
        sun.type = LightType.Directional; sun.intensity = 1.4f; sun.shadows = LightShadows.Soft; sun.transform.eulerAngles = new Vector3(50, -35, 0);

        Material a = Mat("GrassA", new Color(.33f, .66f, .36f)), b = Mat("GrassB", new Color(.39f, .73f, .41f)), wall = Mat("Wall", new Color(.93f, .87f, .72f)), gold = Mat("Gold", new Color(1, .78f, .15f), .5f);
        for (int x = -5; x < 5; x++) for (int z = -5; z < 5; z++)
            Prim(PrimitiveType.Cube, new Vector3(x * 2 + 1, -.5f, z * 2 + 1), new Vector3(2, 1, 2), (x + z) % 2 == 0 ? a : b);
        foreach (var s in new[] { -1, 1 })
        {
            Prim(PrimitiveType.Cube, new Vector3(s * 10.25f, .1f, 0), new Vector3(.5f, 1, 21), wall);
            Prim(PrimitiveType.Cube, new Vector3(0, .1f, s * 10.25f), new Vector3(20, 1, .5f), wall);
        }

        var robot = new GameObject("Player");
        var model = (GameObject)PrefabUtility.InstantiatePrefab(AssetDatabase.LoadAssetAtPath<GameObject>("Assets/Models/robot.fbx"));
        model.transform.SetParent(robot.transform, false);
        Material body = Mat("Body", new Color(.95f, .36f, .14f)), dark = Mat("Dark", new Color(.13f, .16f, .24f)), glow = Mat("Glow", new Color(.3f, .9f, 1), 1);
        var r = model.GetComponentInChildren<Renderer>(); var mats = r.sharedMaterials;
        for (int i = 0; i < mats.Length; i++) mats[i] = mats[i].name.StartsWith("Body") ? body : mats[i].name.StartsWith("Glow") ? glow : dark;
        r.sharedMaterials = mats;
        Debug.Log($"ROBOT bounds {r.bounds}");
        robot.transform.eulerAngles = new Vector3(0, 180, 0);

        var cam = new GameObject("Camera", typeof(Camera)).GetComponent<Camera>(); cam.tag = "MainCamera";
        cam.clearFlags = CameraClearFlags.SolidColor; cam.backgroundColor = new Color(.5f, .78f, .95f);
        cam.fieldOfView = 50; cam.transform.position = new Vector3(0, 9, -10); cam.transform.LookAt(new Vector3(0, .8f, 0));

        var stars = new Transform[5];
        var spots = new[] { new Vector3(3, 1, 2), new Vector3(-3, 1, 3), new Vector3(0, 1, 6), new Vector3(5, 1, -3), new Vector3(-6, 1, -2) };
        for (int i = 0; i < 5; i++) { stars[i] = Prim(PrimitiveType.Cube, spots[i], Vector3.one * .6f, gold).transform; stars[i].eulerAngles = new Vector3(45, 0, 35); }

        var canvas = new GameObject("Canvas", typeof(Canvas), typeof(CanvasScaler));
        canvas.GetComponent<Canvas>().renderMode = RenderMode.ScreenSpaceOverlay;
        var cs = canvas.GetComponent<CanvasScaler>(); cs.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize; cs.referenceResolution = new Vector2(800, 800); cs.screenMatchMode = CanvasScaler.ScreenMatchMode.Expand;
        var T = canvas.transform;
        var jump = Disc(T, "Jump", 190, new Color(1, .45f, .15f, .9f), disc);
        jump.anchorMin = jump.anchorMax = new Vector2(1, 0); jump.anchoredPosition = new Vector2(-140, 170);
        var jt = Label(jump, "JUMP", 44, TextAnchor.MiddleCenter); jt.rectTransform.sizeDelta = new Vector2(190, 190);
        var sb = Disc(T, "Stick", 224, new Color(1, 1, 1, .3f), disc); var sk = Disc(sb, "Knob", 100, new Color(1, 1, 1, .85f), disc);
        var top = Label(T, "", 40, TextAnchor.UpperLeft); top.rectTransform.anchorMin = top.rectTransform.anchorMax = top.rectTransform.pivot = new Vector2(0, 1);
        top.rectTransform.anchoredPosition = new Vector2(30, -40); top.rectTransform.sizeDelta = new Vector2(400, 120);
        var hint = Label(T, "Drag on the left to move", 34, TextAnchor.LowerCenter); hint.rectTransform.anchorMin = hint.rectTransform.anchorMax = new Vector2(.5f, 0);
        hint.rectTransform.anchoredPosition = new Vector2(0, 40); hint.rectTransform.sizeDelta = new Vector2(700, 50);

        var tt = new GameObject("Game", typeof(TouchTest)).GetComponent<TouchTest>();
        tt.robot = robot.transform; tt.cam = cam.transform; tt.stickBase = sb; tt.stickKnob = sk; tt.jumpButton = jump; tt.label = top; tt.stars = stars;
        EditorSceneManager.SaveScene(scene, "Assets/Generated/Main.unity");
        AssetDatabase.SaveAssets();
    }

    public static void BuildWeb()
    {
        MakeScene();
        PlayerSettings.companyName = "Indie Games"; PlayerSettings.productName = "Touch Test";
        PlayerSettings.colorSpace = ColorSpace.Linear;
        PlayerSettings.WebGL.compressionFormat = WebGLCompressionFormat.Brotli;
        PlayerSettings.WebGL.decompressionFallback = false;
        PlayerSettings.WebGL.nameFilesAsHashes = true;
        PlayerSettings.WebGL.dataCaching = true;
        PlayerSettings.WebGL.template = "PROJECT:Phone";
        PlayerSettings.stripEngineCode = true;
        PlayerSettings.SetManagedStrippingLevel(UnityEditor.Build.NamedBuildTarget.WebGL, ManagedStrippingLevel.High);
        var rep = BuildPipeline.BuildPlayer(new[] { "Assets/Generated/Main.unity" }, "../web", BuildTarget.WebGL, BuildOptions.None);
        Debug.Log($"BUILD {rep.summary.result} {rep.summary.totalSize} bytes, {rep.summary.totalErrors} errors, {rep.summary.totalTime}");
        EditorApplication.Exit(rep.summary.result == UnityEditor.Build.Reporting.BuildResult.Succeeded ? 0 : 1);
    }
}
