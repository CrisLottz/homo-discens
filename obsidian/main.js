// Homo Discens in Obsidian: the same page, in its own tab, with the map saved in a file of the vault.
//
// "node build.mjs" writes the finished plugin to dist/obsidian/human-skill-tree/, with the page inside PAGE: it needs no
// internet and never asks for any.
//
// The page runs in a sandboxed frame, so it can't reach the notes, Obsidian or the browser's storage, and POLICY keeps it
// off the network. It believes it is saving to localStorage; that call arrives here as a message and goes to the file. A
// link of the page can't open anything by itself either: it arrives as another message, and only the ones that go to SITES
// open, in the browser of the person who clicked.
const { ItemView, Notice, Plugin, PluginSettingTab, Setting, moment, normalizePath } = require("obsidian");

const PAGE = ""; // build.mjs puts the page here
const TYPE = "homo-discens";
const FILE = "homo-discens.json"; // where the map is saved, unless the settings say another place
const WAIT = 400; // ms without changes before writing
const SITES = /^[a-z-]+\.wikipedia\.org$|^github\.com$/;
const POLICY = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; base-uri 'none'; form-action 'none'";

const TEXTS = {
  en: {
    open: "Open your map", file: "File of your map", help: "Where your answers and levels are saved, inside your vault.",
    unread: (path, why) => `${path} can't be read as a map, so it was left as it is: ${why}`, unsaved: (why) => `Your map could not be saved: ${why}`, foreign: "it has no skills in it",
  },
  es: {
    open: "Abrir tu mapa", file: "Archivo de tu mapa", help: "Dónde se guardan tus respuestas y niveles, dentro de tu vault.",
    unread: (path, why) => `${path} no se puede leer como mapa, así que se dejó como está: ${why}`, unsaved: (why) => `No se pudo guardar tu mapa: ${why}`, foreign: "no tiene habilidades",
  },
};
const LOCALE = moment.locale().slice(0, 2), T = TEXTS[LOCALE] ?? TEXTS.en;

// Goes into the page before its own code: the map it starts from, in the language of Obsidian until the person chooses
// another one, and the storage it writes to.
const bridge = (map) => `<meta http-equiv="Content-Security-Policy" content="${POLICY}"><script>
const PROFILE = ${JSON.stringify({ ...map, lang: map.lang ?? LOCALE }).replaceAll("<", "\\u003c")};
Object.defineProperty(window, "localStorage", { value: {
  getItem: () => null,
  setItem: (key, value) => parent.postMessage({ key, value }, "*"),
} });
addEventListener("click", (event) => {
  const link = event.target.closest?.("a[target=_blank]");
  if (!link) return;
  event.preventDefault();
  parent.postMessage({ open: link.href }, "*");
});
</script>`;

function visit(win, address) {
  let url;
  try { url = new URL(address); } catch { return; }
  if (url.protocol === "https:" && SITES.test(url.hostname)) win.open(url.href, "_blank", "noopener");
}

class MapView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
  }

  getViewType() { return TYPE; }
  getDisplayText() { return "Homo Discens"; }
  getIcon() { return "person-standing"; }

  async onOpen() {
    this.listen(this.containerEl.win);
    // Moved to its own window, the frame loads again and its messages go to that window.
    this.register(this.containerEl.onWindowMigrated((win) => { this.listen(win); void this.show(); }));
    // The file changed outside the map: a sync, or another program.
    this.registerEvent(this.app.vault.on("modify", async (file) => {
      if (file.path === this.plugin.path && !this.pending && (await this.app.vault.read(file)) !== this.text) void this.show();
    }));
    await this.show();
  }

  async onClose() {
    await this.save();
  }

  async show() {
    await this.save();
    const path = (this.path = this.plugin.path), file = this.app.vault.getFileByPath(path);
    this.contentEl.empty();
    this.frame = null; // nothing is written while there is no map on screen
    this.text = "";
    this.map = { skills: {} }; // a new map: the page starts with its interview
    if (file) {
      try {
        this.text = await this.app.vault.read(file);
        this.map = JSON.parse(this.text);
        if (!this.map?.skills) throw new Error(T.foreign);
      } catch (error) {
        this.contentEl.createEl("p", { cls: "homo-discens-problem", text: T.unread(path, error.message) });
        return;
      }
    }
    this.frame = this.contentEl.createEl("iframe", { cls: "homo-discens-map", attr: { title: "Homo Discens", sandbox: "allow-scripts allow-downloads allow-modals" } });
    this.frame.srcdoc = PAGE.replace("<head>", () => `<head>${bridge(this.map)}`);
  }

  listen(win) {
    this.registerDomEvent(win, "message", (event) => {
      if (!this.frame || event.source !== this.frame.contentWindow) return;
      const { key, value, open } = event.data ?? {};
      if (open) return visit(win, open);
      if (key === "homo-discens:lang") this.map = { ...this.map, lang: value };
      else {
        let next;
        try { next = JSON.parse(value); } catch { return; }
        if (!next?.skills) return;
        // The page forgets the skills it doesn't know, such as one that a new version renamed; the file keeps them.
        this.map = { ...next, lang: this.map.lang, skills: { ...this.map.skills, ...next.skills } };
      }
      win.clearTimeout(this.pending);
      this.pending = win.setTimeout(() => this.save(), WAIT);
    });
  }

  async save() {
    if (!this.pending) return;
    this.pending = null;
    const text = JSON.stringify(this.map, null, 2) + "\n", { vault } = this.app;
    if (text === this.text) return;
    this.text = text;
    try {
      const file = vault.getFileByPath(this.path), folder = this.path.split("/").slice(0, -1).join("/");
      if (file) return void (await vault.modify(file, text));
      if (folder && !vault.getFolderByPath(folder)) await vault.createFolder(folder);
      await vault.create(this.path, text);
    } catch (error) { new Notice(T.unsaved(error.message)); }
  }
}

class Settings extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    this.containerEl.empty();
    new Setting(this.containerEl).setName(T.file).setDesc(T.help)
      .addText((text) => text.setPlaceholder(FILE).setValue(this.plugin.path).onChange((value) => { this.typed = value; }));
  }

  hide() { // once, when the settings close, and not at every key
    if (this.typed !== undefined) void this.plugin.moveTo(this.typed);
    this.typed = undefined;
  }
}

module.exports = class HomoDiscens extends Plugin {
  async onload() {
    this.path = (await this.loadData())?.path ?? FILE;
    this.registerView(TYPE, (leaf) => new MapView(leaf, this));
    this.addRibbonIcon("person-standing", `Homo Discens: ${T.open.toLowerCase()}`, () => this.open());
    this.addCommand({ id: "open", name: T.open, callback: () => this.open() });
    this.addSettingTab(new Settings(this.app, this));
  }

  async open() {
    const { workspace } = this.app, leaf = workspace.getLeavesOfType(TYPE)[0] ?? workspace.getLeaf("tab");
    await leaf.setViewState({ type: TYPE, active: true });
    await workspace.revealLeaf(leaf);
  }

  // Another file for the map. The old one stays where it is: a map already in the new place is opened, and if there is
  // none a new map starts.
  async moveTo(typed) {
    const name = typed.trim(), path = name ? normalizePath(name.endsWith(".json") ? name : `${name}.json`) : FILE;
    if (path === this.path) return;
    this.path = path;
    await this.saveData({ path });
    for (const { view } of this.app.workspace.getLeavesOfType(TYPE)) if (view instanceof MapView) await view.show();
  }
};
