import type { ComponentType } from 'react';

/*
 * Component registry. Every file in src/examples exports `meta` and one function per example. The same file is loaded
 * twice: as a module (to render) and as raw text (to show its code), so the code on the page is always the code that
 * runs. Add a component = add one file; the navigation and page appear on their own.
 */
type Meta = { title: string; group: string; description: string };
type Mod = { meta: Meta } & Record<string, ComponentType | Meta>;

const mods = import.meta.glob<Mod>('../examples/*.tsx', { eager: true });
const raws = import.meta.glob<string>('../examples/*.tsx', { eager: true, query: '?raw', import: 'default' });

export type Example = { name: string; title: string; C: ComponentType; code: string };
export type Entry = { slug: string; meta: Meta; examples: Example[]; imports: string };

const words = (s: string) => s.replace(/([a-z])([A-Z])/g, '$1 $2');

/** Split a source file into its import block and one code string per exported example function. */
function split(raw: string) {
  const lines = raw.split('\n');
  const imports = lines.filter((l) => /^import /.test(l)).join('\n');
  const blocks: Record<string, string> = {};
  const starts = lines.map((l, i) => ({ i, m: /^export function (\w+)/.exec(l) })).filter((x) => x.m);
  starts.forEach((s, k) => {
    const end = k + 1 < starts.length ? starts[k + 1].i : lines.length;
    // Keep helper constants declared between the meta line and the first example with the first example.
    let from = s.i;
    if (k === 0) {
      const metaLine = lines.findIndex((l) => l.startsWith('export const meta'));
      const consts = lines.slice(metaLine + 1, s.i).join('\n').trim();
      blocks[s.m![1]] = (consts ? consts + '\n\n' : '') + lines.slice(from, end).join('\n').trim();
      return;
    }
    blocks[s.m![1]] = lines.slice(from, end).join('\n').trim();
  });
  return { imports, blocks };
}

export const REGISTRY: Entry[] = Object.entries(mods).map(([path, mod]) => {
  const slug = path.split('/').pop()!.replace('.tsx', '');
  const { imports, blocks } = split(raws[path]);
  const examples = Object.keys(blocks).map((name) => ({
    name, title: name === 'Default' ? 'Default' : words(name), C: mod[name] as ComponentType,
    code: `${imports}\n\n${blocks[name].replace(/^export function/, 'export function')}`,
  }));
  return { slug, meta: mod.meta, examples, imports };
}).sort((a, b) => a.meta.title.localeCompare(b.meta.title));

export const GROUP_ORDER = ['Actions', 'Forms', 'Data display', 'Feedback', 'Overlays', 'Navigation', 'Disclosure', 'Layout', 'AID patterns'];
