"""Convert a SketchUp Collada export to a batched GLB without extra packages.

Usage: python scripts/convert-warehouse.py audi
The input is public/assets/warehouse-src/<name>/model.dae.
"""

from __future__ import annotations

import hashlib
import json
import math
import mimetypes
import pathlib
import struct
import sys
import xml.etree.ElementTree as ET
from collections import defaultdict

ROOT = pathlib.Path(__file__).resolve().parent.parent
NS = {"c": "http://www.collada.org/2005/11/COLLADASchema"}
TAG = "{%s}" % NS["c"]


def child(element, name):
    return element.find("c:" + name, NS)


def children(element, name):
    return element.findall("c:" + name, NS)


def floats(value):
    return [float(x) for x in value.split()]


IDENTITY = (1., 0., 0., 0., 0., 1., 0., 0., 0., 0., 1., 0., 0., 0., 0., 1.)


def multiply(a, b):
    return tuple(sum(a[r * 4 + k] * b[k * 4 + c] for k in range(4)) for r in range(4) for c in range(4))


def transform(m, p):
    return tuple(sum(m[r * 4 + k] * p[k] for k in range(3)) + m[r * 4 + 3] for r in range(3))


def normal_matrix(m):
    a, b, c, d, e, f, g, h, i = m[0], m[1], m[2], m[4], m[5], m[6], m[8], m[9], m[10]
    co = (e * i - f * h, f * g - d * i, d * h - e * g,
          c * h - b * i, a * i - c * g, b * g - a * h,
          b * f - c * e, c * d - a * f, a * e - b * d)
    det = a * co[0] + b * co[1] + c * co[2]
    if abs(det) < 1e-12:
        return (1., 0., 0., 0., 1., 0., 0., 0., 1.)
    # The cofactor matrix is the inverse transpose.
    return tuple(x / det for x in co)


def transform_normal(m, n):
    p = tuple(sum(m[r * 3 + k] * n[k] for k in range(3)) for r in range(3))
    length = math.sqrt(sum(x * x for x in p)) or 1.
    return tuple(x / length for x in p)


def make_source(source):
    array = child(source, "float_array")
    accessor = source.find("c:technique_common/c:accessor", NS)
    stride = int(accessor.get("stride", "1"))
    values = floats(array.text or "")
    return [values[i:i + stride] for i in range(0, len(values), stride)]


def main(name):
    directory = ROOT / "public" / "assets" / "warehouse-src" / name
    root = ET.parse(directory / "model.dae").getroot()
    unit = float(root.find("c:asset/c:unit", NS).get("meter", "1"))
    up = root.findtext("c:asset/c:up_axis", default="Y_UP", namespaces=NS)
    library_nodes = {n.get("id"): n for n in root.findall("c:library_nodes/c:node", NS)}
    geometries = {g.get("id"): g for g in root.findall("c:library_geometries/c:geometry", NS)}
    materials = {m.get("id"): m for m in root.findall("c:library_materials/c:material", NS)}
    effects = {e.get("id"): e for e in root.findall("c:library_effects/c:effect", NS)}
    images = {i.get("id"): i.findtext("c:init_from", namespaces=NS) for i in root.findall("c:library_images/c:image", NS)}
    # Batching by source material makes a repeated car a manageable number of draw calls.
    batches = defaultdict(lambda: {"position": [], "normal": [], "uv": []})
    instances = 0

    def emit_geometry(instance, matrix):
        nonlocal instances
        geo = geometries.get(instance.get("url", "").lstrip("#"))
        if geo is None:
            return
        instances += 1
        mesh = child(geo, "mesh")
        sources = {s.get("id"): make_source(s) for s in children(mesh, "source") if child(s, "float_array") is not None}
        vertex_sets = {}
        for vertices in children(mesh, "vertices"):
            vertex_sets[vertices.get("id")] = {i.get("semantic"): i.get("source", "").lstrip("#") for i in children(vertices, "input")}
        bindings = {}
        for binding in instance.findall("c:bind_material/c:technique_common/c:instance_material", NS):
            bindings[binding.get("symbol")] = binding.get("target", "").lstrip("#")
        nmat = normal_matrix(matrix)
        for triangles in children(mesh, "triangles"):
            inputs = [(int(i.get("offset", "0")), i.get("semantic"), i.get("source", "").lstrip("#")) for i in children(triangles, "input")]
            stride = max(i[0] for i in inputs) + 1
            index = [int(v) for v in (child(triangles, "p").text or "").split()]
            if len(index) % (stride * 3):
                raise ValueError("Invalid triangle index count")
            key = bindings.get(triangles.get("material"), triangles.get("material", "default"))
            batch = batches[key]
            for at in range(0, len(index), stride):
                position = normal = texcoord = None
                for offset, semantic, source_id in inputs:
                    value = index[at + offset]
                    if semantic == "VERTEX":
                        vertex = vertex_sets[source_id]
                        position = sources[vertex["POSITION"]][value][:3]
                        if "NORMAL" in vertex:
                            normal = sources[vertex["NORMAL"]][value][:3]
                    elif semantic == "NORMAL":
                        normal = sources[source_id][value][:3]
                    elif semantic == "TEXCOORD" and texcoord is None:
                        texcoord = sources[source_id][value][:2]
                if position is None:
                    raise ValueError("Missing vertex position")
                p = transform(matrix, position)
                n = transform_normal(nmat, normal or [0, 0, 1])
                if up == "Z_UP":
                    p, n = (p[0], p[2], -p[1]), (n[0], n[2], -n[1])
                batch["position"].extend(x * unit for x in p)
                batch["normal"].extend(n)
                batch["uv"].extend((texcoord[0], 1 - texcoord[1]) if texcoord else (0., 0.))

    def visit(node, parent, path):
        if id(node) in path:
            raise ValueError("Cyclic Collada nodes")
        matrix_node = child(node, "matrix")
        local = tuple(floats(matrix_node.text)) if matrix_node is not None else IDENTITY
        matrix = multiply(parent, local)
        for instance in children(node, "instance_geometry"):
            emit_geometry(instance, matrix)
        for instance in children(node, "instance_node"):
            target = library_nodes.get(instance.get("url", "").lstrip("#"))
            if target is not None:
                visit(target, matrix, path | {id(node)})
        for nested in children(node, "node"):
            visit(nested, matrix, path | {id(node)})

    visual_scene = root.find("c:library_visual_scenes/c:visual_scene", NS)
    for node in children(visual_scene, "node"):
        visit(node, IDENTITY, set())
    print(name, "geometry instances", instances, "materials", len(batches))

    gltf = {"asset": {"version": "2.0", "generator": "Ehkam Collada converter"},
            "scene": 0, "scenes": [{"nodes": [0]}], "nodes": [{"mesh": 0}],
            "meshes": [{"primitives": []}], "materials": [], "buffers": [], "bufferViews": [], "accessors": [],
            "images": [], "textures": [], "samplers": [{"magFilter": 9729, "minFilter": 9987, "wrapS": 10497, "wrapT": 10497}]}
    binary = bytearray()

    def pad4():
        binary.extend(b"\0" * (-len(binary) % 4))

    def write_view(data, target=None):
        pad4()
        view = {"buffer": 0, "byteOffset": len(binary), "byteLength": len(data)}
        if target:
            view["target"] = target
        gltf["bufferViews"].append(view)
        binary.extend(data)
        return len(gltf["bufferViews"]) - 1

    def attribute(values, components, bounds=False):
        view = write_view(struct.pack("<%sf" % len(values), *values), 34962)
        accessor = {"bufferView": view, "componentType": 5126, "count": len(values) // components,
                    "type": {2: "VEC2", 3: "VEC3"}[components]}
        if bounds:
            accessor["min"] = [min(values[i::components]) for i in range(components)]
            accessor["max"] = [max(values[i::components]) for i in range(components)]
        gltf["accessors"].append(accessor)
        return len(gltf["accessors"]) - 1

    image_cache = {}

    def image_texture(path):
        file = directory / path.replace("\\", "/")
        if not file.is_file():
            print("Missing image", file)
            return None
        data = file.read_bytes()
        digest = hashlib.sha256(data).digest()
        if digest in image_cache:
            return image_cache[digest]
        view = write_view(data)
        mime = mimetypes.guess_type(file.name)[0] or "image/jpeg"
        gltf["images"].append({"bufferView": view, "mimeType": mime})
        gltf["textures"].append({"sampler": 0, "source": len(gltf["images"]) - 1})
        index = len(gltf["textures"]) - 1
        image_cache[digest] = index
        return index

    def material_info(material_id):
        material = materials.get(material_id)
        effect_id = child(material, "instance_effect").get("url", "").lstrip("#") if material is not None else ""
        effect = effects.get(effect_id)
        result = {"name": material.get("name", material_id) if material is not None else material_id,
                  "pbrMetallicRoughness": {"baseColorFactor": [1, 1, 1, 1], "metallicFactor": .04, "roughnessFactor": .78},
                  "doubleSided": True}
        if effect is None:
            return result
        profile = child(effect, "profile_COMMON")
        technique = child(profile, "technique")
        shader = next(iter(technique), None)
        if shader is None:
            return result
        diffuse = child(shader, "diffuse")
        if diffuse is not None:
            color = child(diffuse, "color")
            texture = child(diffuse, "texture")
            if color is not None:
                values = floats(color.text)
                result["pbrMetallicRoughness"]["baseColorFactor"] = (values + [1.])[:4]
            if texture is not None:
                newparams = {p.get("sid"): p for p in children(profile, "newparam")}
                sampler = newparams.get(texture.get("texture"))
                surface_id = sampler.findtext("c:sampler2D/c:source", namespaces=NS) if sampler is not None else None
                surface = newparams.get(surface_id)
                image_id = surface.findtext("c:surface/c:init_from", namespaces=NS) if surface is not None else None
                image_path = images.get(image_id)
                if image_path:
                    texture_index = image_texture(image_path)
                    if texture_index is not None:
                        result["pbrMetallicRoughness"]["baseColorTexture"] = {"index": texture_index}
        if any(word in result["name"].lower() for word in ("glass", "window", "chrome", "metal")):
            result["pbrMetallicRoughness"].update({"metallicFactor": .42, "roughnessFactor": .3})
        if result["pbrMetallicRoughness"]["baseColorFactor"][3] < 1:
            result["alphaMode"] = "BLEND"
        return result

    for material_id, values in batches.items():
        if not values["position"]:
            continue
        if name == "tower" and materials.get(material_id) is not None and materials[material_id].get("name") in {"material", "_10-1-"}:
            continue  # The supplied tower export includes an enormous ground plane.
        material_index = len(gltf["materials"])
        gltf["materials"].append(material_info(material_id))
        attributes = {"POSITION": attribute(values["position"], 3, True),
                      "NORMAL": attribute(values["normal"], 3),
                      "TEXCOORD_0": attribute(values["uv"], 2)}
        gltf["meshes"][0]["primitives"].append({"attributes": attributes, "material": material_index, "mode": 4})
    gltf["buffers"].append({"byteLength": len(binary)})
    json_data = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
    json_data += b" " * (-len(json_data) % 4)
    pad4()
    output = ROOT / "public" / "assets" / "warehouse" / (name + ".glb")
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_bytes(struct.pack("<4sII", b"glTF", 2, 12 + 8 + len(json_data) + 8 + len(binary)) +
                       struct.pack("<I4s", len(json_data), b"JSON") + json_data +
                       struct.pack("<I4s", len(binary), b"BIN\0") + binary)
    print(output.name, output.stat().st_size, "bytes", len(gltf["images"]), "unique images")


if __name__ == "__main__":
    main(sys.argv[1])
