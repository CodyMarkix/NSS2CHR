import { exec, spawn } from 'child_process';

const bundle_application = exec(
	'./node_modules/.bin/webpack --config webpack.config.js',
	(error, stdout, stderr) => {
		if (error) {
			console.log(error);
			process.exit();
		}

		let sea_command = "";
		switch (process.platform) {
			case "win32": {
				sea_command = "node --build-sea seaconfig-nt.json";
				break;
			}

			default: {
				sea_command = "node --build-sea seaconfig-unix.json";
				break;
			}
		}

		const sea_compilation = exec(sea_command, (error, stdout, stderr) => {
			if (error) {
				console.log(error);
				process.exit();
			}
		});
});
