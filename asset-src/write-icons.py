"""Write src/looks/icons.ts from assets/looks/<look>/icons (run from the plugin folder after build-assets.sh)."""
import os
looks = ['pencil', 'minimal', 'orbit', 'interface', 'lattice', 'ready']
L = ["// Generated from assets/looks/<look>/icons: the pictures a home button can use in each look.",
     "// Gamer has none (its buttons are the console's own). Run: python3 asset-src/write-icons.py",
     "import type {LookId} from '../config';", '']
for lk in looks:
    names = sorted(f[:-4] for f in os.listdir(f'assets/looks/{lk}/icons') if f.endswith('.png'))
    L.append(f'const {lk.upper()}: Record<string, any> = {{')
    L += [f"  '{n}': require('../../assets/looks/{lk}/icons/{n}.png')," for n in names]
    L.append('};')
L.append('export const ICONSETS: Record<LookId, Record<string, any>> = {' + ', '.join(f'{lk}: {lk.upper()}' for lk in looks) + ', gamer: {}};')
L.append(open(os.path.join(os.path.dirname(__file__), 'icons-tail.txt')).read())
open('src/looks/icons.ts', 'w').write('\n'.join(L))
