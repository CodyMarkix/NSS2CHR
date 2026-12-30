import { exec, spawn } from 'child_process';

process.loadEnvFile('.env');

const assembly_build = exec('ca65 -o build/testrom.o test/testrom.s', (error, stdout, stderr) => {
	if (error) {
		console.log(error);
		process.exit();
	}

	console.log('Built test ROM');
	const linking = exec('ld65 -C test/nrom.cfg -o build/a.out build/testrom.o', (error, stdout, stderr) => {
		if (error) {
			console.log(error);
			process.exit();
		}

		const emulator_run = spawn(process.env.EMULATOR_PATH, ['build/a.out']);
		emulator_run.on('error', error => {
			console.log(error);
			process.exit();
		});

		emulator_run.on('exit', code => {
			process.exit();
		});
	});
});
