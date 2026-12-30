import arg from 'arg';

const args = arg({
	'--help': Boolean,
	'--version': Boolean,
	'--verbose': Boolean,
	'--output': String,

	'-h': '--help',
	'-v': '--version',
	'-o': '--output'
});

export default args;
