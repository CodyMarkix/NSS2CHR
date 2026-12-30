import fs from 'node:fs';
import args from '../args.js';

namespace NSS {
	export interface NSSCHRData {
		tileData: Uint8Array
		paletteData: Array<string>
	}
	
	export class NSS {
		chrData: NSSCHRData;

		constructor(fd: string) {
			let rawData = NSS.readNSSFileSync(fd);
			let chrLine = NSS.parseNSSData(rawData);
			this.chrData = NSS.parseCHRMain(chrLine);
		}

		private static parseNSSData(data: Array<string>) {
			let CHRMainLine = "";

			for (let i: number = 0; i < data.length; i++) {
				let keyValuePair: Array<string> = data[i]!.split('=');
				if (keyValuePair[0] != 'CHRMain') {
					continue;
				} else {
					if (keyValuePair[1]) {
						CHRMainLine = keyValuePair[1];
					} else {
						throw new ReferenceError();
					};
				}
			}

			if (args['--verbose']) {
				console.log(`INFO: Read CHR data ${CHRMainLine}`);
			}
			return CHRMainLine;
		}
	
		private static parseCHRMain(data: string) {
			let tiledata = "";
			let palettedata = "";
			let varToConcat = 0;

			for (let i = 0; i < data.length; i++) {
				if (data[i] == '[') {
					varToConcat = 1;
					continue;
				}


				if (data[i] == ']') {
					palettedata = palettedata.concat('\n');
					varToConcat = 0;
					continue;
				}

				switch (varToConcat) {
					case 0: {
						tiledata = tiledata.concat(data[i]!);
						break;
					}
					case 1: {
						palettedata = palettedata.concat(data[i]!);
						break;
					}
					default: {
						break;
					}
				};

			}

			let returnedData: NSS.NSSCHRData = {	
				tileData: Uint8Array.fromHex(tiledata),
				paletteData: palettedata.split('\n').slice(0, -1)
			}

			if (args['--verbose']) {
				console.log(`INFO: Parsed CHR data as ${returnedData.tileData}; ${returnedData.paletteData}`);
			}

			return returnedData;
		}

		private static readNSSFileSync(fd: string): Array<string> {
			if (args['--verbose']) {
				console.log(`INFO: Reading NSS file ${fd}`);
			}

			const dataRaw: string = fs.readFileSync(fd, 'utf8');
			const dataUnfiltered: Array<string> = dataRaw.split(dataRaw.includes("\r\n") ? "\r\n" : "\n");
			const data: Array<string> = []

			for (let i = 0; i < dataUnfiltered.length; i++) {
				if (dataUnfiltered[i]!.includes('=') && !(dataUnfiltered[i]!.includes(';'))) {
					data.push(dataUnfiltered[i]!);
				}
			}

			return data;
		}

		private static createCHRBuffer(path: string, data: Uint8Array, alignment: number): Buffer {
			let paddingLength = (alignment * 1000) - data.length;
			let padding: Uint8Array = new Uint8Array(paddingLength);

			let fileBuf = Buffer.from(data);
			let paddingBuf = Buffer.from(padding);
			let fullBuf = Buffer.concat([fileBuf, paddingBuf]);

			return fullBuf;
		}

		public static writeCHRToFile(path: string, data: Uint8Array, alignment: number) {
			if (args['--verbose']) {
				console.log(`INFO: Writing CHR data aligned at ${alignment}K to ${path}`);
			}

			let dataBuf = NSS.createCHRBuffer(path, data, alignment);
			fs.writeFileSync(path, dataBuf);
		}
	}

}

export default NSS;
