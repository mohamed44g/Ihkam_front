# 3D Warehouse models used in the Jeddah scene

| Local model | Source | Creator |
| --- | --- | --- |
| `tower.glb` | [building](https://3dwarehouse.sketchup.com/model/af279aab2b0a5b450089a4df44565a0/building) | lvshoutuo |
| `ferrari.glb` | [cars](https://3dwarehouse.sketchup.com/model/3982588e861d54e5a55f07c9478a94a8/cars) | nik |
| `bmw.glb` | [Car](https://3dwarehouse.sketchup.com/model/7c791aa9-9bbb-4b63-8eba-481a0017c14c/Car) | Hermes |
| `audi.glb` | [audi tt](https://3dwarehouse.sketchup.com/model/36d69038-fc25-4041-b10a-e45b4cbff1b4/audi-tt) | Alfandy B. |

The tower, BMW and Audi were converted from the models' Collada downloads with `scripts/convert-warehouse.py`. The tower's exported ground plane was omitted. The Ferrari uses the Warehouse GLB download. `scripts/externalize-glb-images.py` extracts embedded textures into `textures/` so browsers can request them through normal HTTP URLs.

Keep this source record with the assets. Confirm the model reuse terms before publishing the assets commercially.
