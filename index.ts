abstract class FileSystemItem {
    constructor(protected name: string) {}
    abstract getSize(): number;
    abstract print(indent: string): void;
}

class File extends FileSystemItem {
    constructor(name: string, private size: number) {
        super(name);
    }

    getSize(): number {
        return this.size;
    }

    print(indent: string): void {
        console.log(`${indent}📄 ${this.name} (${this.size} KB)`);
    }
}

class Folder extends FileSystemItem {
    private children: FileSystemItem[] = [];

    add(item: FileSystemItem): void {
        this.children.push(item);
    }

    getSize(): number {
        return this.children.reduce((total, child) => total + child.getSize(), 0);
    }

    print(indent: string): void {
        console.log(`${indent}📂 ${this.name} (Total: ${this.getSize()} KB)`);
        for (const child of this.children) {
            child.print(indent + "  ");
        }
    }

    createAndAddFile(name: string, size: number): void {
        const newFile = new File(name, size);
        this.add(newFile);
    }
}

const root = new Folder("Proyecto_OmniGest");
const src = new Folder("src");
const docs = new Folder("docs");

root.add(src);
root.add(docs);

src.createAndAddFile("index.ts", 15);
src.createAndAddFile("database.ts", 22);

const manual = new File("manual.pdf", 500);
docs.add(manual);

root.print("");