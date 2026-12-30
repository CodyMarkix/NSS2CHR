import arg from 'arg';
import path from 'path';
import NSS from './nss/NSS.js';

function main() {
	const args = arg({
		'--help': Boolean,
		'--version': Boolean,
		'--verbose': Boolean,
		'--output': String,

		'-h': '--help',
		'-v': '--version',
		'-o': '--output'
	});

	if (args['--help']) {
		// Help text
		console.log('nss2chr [options] file\n\n' +
					'file: input NSS session file\n\n' +
					'--help -h: show this help message\n' +
					'--version -v: print the current version\n' +
					'--verbose: increase verbosity\n' +
					'--output -o: set the output file');
		process.exit();
	}


	try {
		if (args['_'][0]) {
			let nssfile = new NSS.NSS(args['_'][0]);
			NSS.NSS.writeCHRToFile(args['--output'] ? args['--output'] : 'out.chr', nssfile.chrData.tileData, 8);
		} else {
			throw new arg.ArgError(`Invalid output file: ${args['_'][0]!}`, 'ARG_UNKNOWN_OPTION'); 
		}
	} catch (err: any) {
		if (err.code == 'ARG_UNKNOWN_OPTION' || err.code == 'ENOENT') {
			console.log('ERROR: Invalid output file specified.')
		}
		process.exit();
	}
}

main();
