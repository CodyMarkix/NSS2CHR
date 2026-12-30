import fs from 'fs';
import path from 'path';
import NSS from './nss/NSS.js';

function main() {
	let nssfile = new NSS.NSS(`${path.resolve()}/test.nss`);
	console.log(nssfile.chrData);
	NSS.NSS.writeCHRToFile('./test.chr', nssfile.chrData.tileData, 8);
}

main();
