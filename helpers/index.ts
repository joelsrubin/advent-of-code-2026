export async function getLines(path: string, delimiter: string = '\n') {
    const file = Bun.file(path);

    const text = await file.text();
    const lines = text.split(delimiter)
    return lines
}