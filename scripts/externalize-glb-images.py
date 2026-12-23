"""Move embedded GLB images to static files so browser texture loading uses HTTP URLs."""

from __future__ import annotations

import hashlib
import json
import pathlib
import struct
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent / "public" / "assets" / "warehouse"


def align4(data: bytearray, fill: bytes = b"\0"):
    data.extend(fill * (-len(data) % 4))


def process(name: str):
    path = ROOT / f"{name}.glb"
    data = path.read_bytes()
    if data[:4] != b"glTF":
        raise ValueError(f"Not a GLB: {path}")
    json_length = struct.unpack_from("<I", data, 12)[0]
    gltf = json.loads(data[20:20 + json_length])
    image_views = {image["bufferView"] for image in gltf.get("images", []) if "bufferView" in image}
    if not image_views:
        print(name, "already external or no images")
        return
    binary_start = 20 + json_length + 8
    images_dir = ROOT / "textures"
    images_dir.mkdir(exist_ok=True)
    seen = {}
    for image in gltf["images"]:
        view = gltf["bufferViews"][image.pop("bufferView")]
        start = binary_start + view.get("byteOffset", 0)
        payload = data[start:start + view["byteLength"]]
        extension = ".png" if image.pop("mimeType", "image/jpeg") == "image/png" else ".jpg"
        digest = hashlib.sha256(payload).hexdigest()[:16]
        filename = f"{name}-{digest}{extension}"
        if filename not in seen:
            (images_dir / filename).write_bytes(payload)
            seen[filename] = True
        image["uri"] = "textures/" + filename
    new_views = []
    new_binary = bytearray()
    mapping = {}
    for index, view in enumerate(gltf["bufferViews"]):
        if index in image_views:
            continue
        align4(new_binary)
        start = binary_start + view.get("byteOffset", 0)
        copy = dict(view)
        copy["byteOffset"] = len(new_binary)
        new_binary.extend(data[start:start + view["byteLength"]])
        mapping[index] = len(new_views)
        new_views.append(copy)
    gltf["bufferViews"] = new_views

    def remap(value):
        if isinstance(value, dict):
            for key, item in value.items():
                if key == "bufferView":
                    value[key] = mapping[item]
                else:
                    remap(item)
        elif isinstance(value, list):
            for item in value:
                remap(item)

    remap(gltf)
    align4(new_binary)
    gltf["buffers"][0]["byteLength"] = len(new_binary)
    json_bytes = bytearray(json.dumps(gltf, separators=(",", ":")).encode("utf-8"))
    align4(json_bytes, b" ")
    path.write_bytes(
        struct.pack("<4sII", b"glTF", 2, 12 + 8 + len(json_bytes) + 8 + len(new_binary))
        + struct.pack("<I4s", len(json_bytes), b"JSON") + json_bytes
        + struct.pack("<I4s", len(new_binary), b"BIN\0") + new_binary
    )
    print(name, len(seen), "textures", path.stat().st_size, "GLB bytes")


if __name__ == "__main__":
    for model in sys.argv[1:]:
        process(model)
