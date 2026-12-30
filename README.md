# NSS2CHR

NSS2CHR is a super duper simple CLI tool that takes a [NEXXT](https://frankengraphics.itch.io/nexxt) session file and exports its pattern table data to a CHR file. This tool is made specifically to work with build systems, such as GNU Make. (crazy right?)

## Build into executable

Due to the nature of me not wanting to need to pull in a whole JS runtime as a dependency for a C/Assembly project, it is possible to bundle the app into an executable by the included script file:

```bash
npm run package
```

---

![xkcd 3233](https://imgs.xkcd.com/comics/make_it_myself_2x.png)
