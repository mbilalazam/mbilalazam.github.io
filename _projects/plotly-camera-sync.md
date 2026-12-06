---
layout: page
title: "Synchronizing Camera Motion Across Plotly 3D Scenes"
description: Fifty lines of JavaScript that keep several Plotly 3D scenes pointing the same way, with a liquid-argon event display as the worked example.
img: assets/img/project_spine_camera_synchronization_patch/spine_gemini_cover.png
importance: 1
category: work
related_publications: false
---

## The Problem

Plotly can place several 3D scenes in one HTML page, side by side, which is the natural way to compare two versions of the same object. Each scene, though, keeps its own camera. Rotate one and the others stay where they were, so putting both panels at the same angle is something you do by hand, every single time.

Plotly does give you the pieces to fix this. It exposes each scene's camera in the layout and fires an event whenever one of them moves. Nothing connects the scenes to each other, but the hooks to connect them are there.

---

## How It Works

The patch is one file, `sync_camera.js`, about fifty lines. It listens for `plotly_relayout`, works out which scene's camera moved, and copies that camera to the others. A flag is held while it does so, because applying the change fires the same event again and without the flag it would loop.

{% raw %}
```javascript
const graph = document.querySelector('.plotly-graph-div');
const scenes = ['scene', 'scene2'];
let isSyncing = false;

graph.on('plotly_relayout', (eventdata) => {
  if (isSyncing) return;
  
  // Find which scene's camera changed
  let camScene = null;
  let camData = null;
  for (const sceneName of scenes) {
    const key = sceneName + '.camera';
    if (eventdata.hasOwnProperty(key)) {
      camScene = sceneName;
      camData = eventdata[key];
      break;
    }
  }
  
  if (!camScene) return;
  isSyncing = true;
  
  // Mirror camera to all other scenes
  scenes.forEach(sceneName => {
    if (sceneName !== camScene) {
      let update = {};
      update[sceneName + '.camera'] = camData;
      Plotly.relayout(graph, update).catch(() => {}).then(() => {
        isSyncing = false;
      });
    }
  });
});

console.log("Camera synchronization enabled.");
```
{% endraw %}

The scene names come from the array at the top. The default, `['scene', 'scene2']`, covers a two-panel figure. Add names to it for more panels and nothing else has to change.

---

## Adding It to a Page

**Option 1: a script tag.** Put `sync_camera.js` beside the generated HTML file and add one line before the closing `</body>` tag.

{% raw %}
```html
<script src="sync_camera.js"></script>
```
{% endraw %}

**Option 2: inject it from Python.** If the HTML is written by a script, append the same code to the file after writing it.

{% raw %}
```python
def add_camera_sync_to_html(html_file_path):
    js_sync_code = '''
    <script type="text/javascript">
      const graph = document.querySelector('.plotly-graph-div');
      const scenes = ['scene', 'scene2'];
      let isSyncing = false;
      graph.on('plotly_relayout', (eventdata) => {
        if (isSyncing) return;
        let camScene = null;
        let camData = null;
        for (const sceneName of scenes) {
          const key = sceneName + '.camera';
          if (eventdata.hasOwnProperty(key)) {
            camScene = sceneName;
            camData = eventdata[key];
            break;
          }
        }
        if (!camScene) return;
        isSyncing = true;
        scenes.forEach(sceneName => {
          if (sceneName !== camScene) {
            let update = {};
            update[sceneName + '.camera'] = camData;
            Plotly.relayout(graph, update).catch(() => {}).then(() => {
              isSyncing = false;
            });
          }
        });
      });
      console.log("Camera synchronization enabled.");
    </script>
    '''
    
    with open(html_file_path, 'r', encoding='utf-8') as f:
        html_content = f.read()
    
    new_html_content = html_content.replace('</body>', js_sync_code + '\n</body>')
    
    with open(html_file_path, 'w', encoding='utf-8') as f:
        f.write(new_html_content)

# Usage: call it on the HTML file once the figure has been written
add_camera_sync_to_html('event_display.html')
```
{% endraw %}

Neither option cares what produced the figure. Any page with more than one Plotly 3D scene will do.

---

## Where I Used It: SPINE Event Displays

The patch came out of a real annoyance. [SPINE](https://github.com/DeepLearnPhysics/spine) is a reconstruction framework for liquid-argon neutrino detectors, and its event display draws two Plotly 3D scenes side by side: the reconstructed particles, which are what the detector and its algorithms measure, and the truth particles, which are what the simulation actually did. Comparing them properly means viewing both from the same angle.

{% raw %}
```python
from spine.vis.out import Drawer
import plotly.io as pio

def visualize_and_sync(entry_number, reco_interaction_id, truth_interaction_id=None):
    # Load SPINE data
    data = driver.process(entry=entry_number)
    
    # Filter to specific interaction
    reco_particles = [p for p in data['reco_particles'] 
                      if p.interaction_id == reco_interaction_id]
    truth_particles = [p for p in data['truth_particles'] 
                       if p.interaction_id == truth_interaction_id]
    
    # Create visualization
    drawer = Drawer(data, draw_mode='both', detector='2x2', split_scene=True)
    fig = drawer.get(
        obj_type='particles',
        attr='pid',
        draw_end_points=True,
        draw_vertices=True,
        synchronize=False,
        titles=['Reconstructed Particles', 'Truth Particles']
    )
    
    fig.update_layout(height=800, width=1000)
    pio.write_html(fig, 'event_display.html', full_html=True)
    add_camera_sync_to_html('event_display.html')
```
{% endraw %}

One caveat. I wrote this against an older version of SPINE, and a later version may well synchronize the two scenes on its own, so check before adding anything. That does not affect the JavaScript, which never knew about SPINE in the first place.

---

## Extending It

The same handler pattern applies to anything else Plotly reports through `plotly_relayout` or its sibling events, so synchronized hover or shared annotations would work the same way: catch the event, identify the source, apply it to the rest, and hold a flag while you do.

---

**Repository**: [SPINE-Camera-Synchronization-Patch](http://github.com/mbilalazam/SPINE-Camera-Synchronization-Patch/)<br>
**Plotly event reference**: [plotly_relayout and friends](https://plotly.com/javascript/plotlyjs-events/)
