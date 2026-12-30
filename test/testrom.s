.segment "HEADER"

.byte "N", "E", "S", $1A
.byte $02
.byte $01
.byte %00000000
.byte %00001000
.byte $00, $00, $00, $00, $01, $00, $00, $00

.segment "CODE"

start:
	sei
	cld
	ldx #$40
	stx $4017
	ldx #$ff
	txs
	inx
	stx $2000
	stx $2001
	stx $4010

	bit $2002

	@vblankwait1:
		bit $2002
		bpl @vblankwait1

	txa

	@clrmem:
		sta $00,x
		sta $100,x
		sta $200,x
		sta $300,x
		sta $400,x
		sta $500,x
		sta $600,x
		sta $700,x
		inx
		bne @clrmem

	@vblankwait2:
		bit $2002
		bpl @vblankwait2

	main:
		jmp main

.segment "CHR0"
.incbin "test.chr"
