import fs from 'node:fs';

export interface NSSFilenameMetadata {
	CHR: string,
	Name: string | undefined,
	Pal: string,
	MetaSpriteBank: string | undefined,
	TileProps: string | undefined,
	MetatileText: string | undefined,
	AssociatedMetatiles : string | undefined
}

export interface NSSFile {
	
}

export class NSS {
	filename: NSSFilenameMetadata

	constructor(fd: string) {
		let rawData = NSS.readNSSFileSync(fd);
		
	}
	
	private static parseNSSData(data: Array<string>) {
		
	}

	private static readNSSFileSync(fd: string): Array<string> {
		try {
			const dataRaw: string = fs.readFileSync('./Pier3_remaster.nss', 'utf8');
			const dataUnfiltered: Array<string> = dataRaw.split(dataRaw.includes("\r\n") ? "\r\n" : "\n");
			const data: Array<string> = []

			for (let i = 0; i < dataUnfiltered.length; i++) {
				if (dataUnfiltered[i]!.includes('=') && !(dataUnfiltered[i]!.includes(';'))) {
					data.push(dataUnfiltered[i]!);
				}
			}

			return data;

		} catch (err){
			console.log(err);
			return [];
		}
	}
}
