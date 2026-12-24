## [2.0.1](https://github.com/simongolms/gol.ms/compare/v2.0.0...v2.0.1) (2026-12-24)

### Build System

* **deps-dev:** bump the npm group with 3 updates ([5f2d77e](https://github.com/simongolms/gol.ms/commit/5f2d77ee79bdd9ba84f69db29216e82471b26bff))

## [2.0.0](https://github.com/simongolms/gol.ms/compare/v1.1.12...v2.0.0) (2026-12-20)

### ⚠ BREAKING CHANGES

* requires node 26 and next 16; the static `export`
  script and the `dist` output are removed in favour of vercel builds.

### Build System

* add next.js generated agent rules ([5e56829](https://github.com/simongolms/gol.ms/commit/5e56829f95dcd849447d3900f50d8f1aa4175b5d))
* replace eslint, prettier and husky with oxlint, oxfmt and prek ([93e3d61](https://github.com/simongolms/gol.ms/commit/93e3d611f8b0fc077bfb7c4617c91dc45fb5c828))
* update Node.js version in .nvmrc to 26.15.1 ([acdf9d1](https://github.com/simongolms/gol.ms/commit/acdf9d15b5dcb914a8fe6f24d66f4f1b8191926c))
* **prek:** use prek.toml instead of .pre-commit-config.yaml ([713c91c](https://github.com/simongolms/gol.ms/commit/713c91cdc5e06a52c46395c1b7a4b733ccde3689))
* use typescript for config files ([6665578](https://github.com/simongolms/gol.ms/commit/6665578904025621b48c4cfee59a6a7bf3bc0313))

### Continuous Integration

* add check workflow and update release and codeql workflows ([1664301](https://github.com/simongolms/gol.ms/commit/16643019d3946d6dcc14dd8045cd43447240b523))
* run release only after checks pass and add dependabot ([b486263](https://github.com/simongolms/gol.ms/commit/b4862631cb0cbf598f0986b86c986782482c0c4a))

### Documentation

* add domain glossary ([9d58605](https://github.com/simongolms/gol.ms/commit/9d5860540e29bb227f3955eeb93762d7279ed273))
* describe the stack and development workflow ([38960d2](https://github.com/simongolms/gol.ms/commit/38960d28e055fd82dc76401d52dffef33ce84564))
* enhance README with project details, features, tech stack, and contributing guidelines ([4488fdd](https://github.com/simongolms/gol.ms/commit/4488fdd0f6a4bdd0be995a2c6c65abd4656b322d))

### Features

* add custom 404 page ([09cece8](https://github.com/simongolms/gol.ms/commit/09cece83e0b55f1df2eba809868831474dbe4bcf))
* add security headers ([9f98f3b](https://github.com/simongolms/gol.ms/commit/9f98f3b5ea686a949a926c0b41f6dc5500ce1da5))
* add startMs prop to Typewriter component for customizable cursor blink timing ([fa88006](https://github.com/simongolms/gol.ms/commit/fa8800679cf9151e6dae3abd74dfc8992be1d8fb))
* **seo:** add structured data, crawl files and web manifest ([d33f041](https://github.com/simongolms/gol.ms/commit/d33f041b7d66ea7168d4a46e6ab17c2322a3b924))
* **typewriter:** enhance typing effect with cursor and frame creation logic ([7b98563](https://github.com/simongolms/gol.ms/commit/7b98563335e2562e987b533ca15ea5cf3961bec4))
* migrate to next 16 app router and react 19 ([b5ac283](https://github.com/simongolms/gol.ms/commit/b5ac2837e5f6f783fc79083512fed30b65f011a6))

### Bug Fixes

* **typewriter:** handle empty text and reserve line height before first frame ([9758b72](https://github.com/simongolms/gol.ms/commit/9758b72793de8a64f3bc24bbc6ca39ba9bc81dca))
* **a11y:** improve labels, screen reader output and reduced motion ([6eab068](https://github.com/simongolms/gol.ms/commit/6eab0687ad86546438d0652044025d775fd53467))
* **tsconfig:** leave unused variable checks to oxlint ([ede11c9](https://github.com/simongolms/gol.ms/commit/ede11c9f5ad8bb5cd3e08fbea2cd407a7fadfa53))
* **theme:** sync browser theme-color with the selected theme ([316a77c](https://github.com/simongolms/gol.ms/commit/316a77c25ad574b0db0ebc3d667070b6d355b39c))

### Performance Improvements

* serve AVIF background images with JPEG fallback ([f84e599](https://github.com/simongolms/gol.ms/commit/f84e5994cb4d6e8cae496d00b3df72ce1d54ec9b))

### Code Refactoring

* **site:** derive URLs, JSON-LD, metadata and manifest in one module ([d692901](https://github.com/simongolms/gol.ms/commit/d69290162146c47a9e8ea31a1e001ccb2e33d888))
* **config:** make config the single source of site content ([e178651](https://github.com/simongolms/gol.ms/commit/e1786511a9637c81203f96e6d6830de493a08b8b))
* **typewriter:** move frame sequencing into a playback module ([08662a0](https://github.com/simongolms/gol.ms/commit/08662a083739e9be0b3308bfe6e946858e7f4aac))
* **theme:** own the palette, provider and toggle in one module ([a71e8f8](https://github.com/simongolms/gol.ms/commit/a71e8f82f76b050bb29e6b7738473361bba5a6ed))
* remove unnecessary whitespace in multiple files ([034ebc1](https://github.com/simongolms/gol.ms/commit/034ebc1a4728831acb1ff2a63ca4fc5d0f695393))
* restructure components into one folder per component ([8062fd2](https://github.com/simongolms/gol.ms/commit/8062fd23e5fc7ec34561154231ff9214e51920b7))
* share the page skeleton between home and 404 ([483f091](https://github.com/simongolms/gol.ms/commit/483f091170a72ce470b934a605d17c0befd8ff70))

### Styles

* replace breakpoints with fluid clamp() sizes ([aef5c15](https://github.com/simongolms/gol.ms/commit/aef5c15c3a8033308b0c42d7d0b8007b7a3b8da3))

## [1.1.12](https://github.com/simongolms/gol.ms/compare/v1.1.11...v1.1.12) (2022-10-31)


### Build System

* **deps:** update dependencies ([d14addf](https://github.com/simongolms/gol.ms/commit/d14addf4ac32d7cfa6b73954e33cf08e4b50f432))


### Continuous Integration

* **github:** use nodejs v18 in workflow ([c794d68](https://github.com/simongolms/gol.ms/commit/c794d681524379f00f4b15417368f1ecd7c0b547))

## [1.1.11](https://github.com/simongolms/gol.ms/compare/v1.1.10...v1.1.11) (2022-10-24)


### Build System

* **deps:** update dependencies ([0665191](https://github.com/simongolms/gol.ms/commit/06651912d1008399feac8181019a8012acc624f0))
* **deps:** update dependencies ([9fcb7da](https://github.com/simongolms/gol.ms/commit/9fcb7da658a141d4da2f984f7b9a3486b5e83b66))

## [1.1.10](https://github.com/simongolms/gol.ms/compare/v1.1.9...v1.1.10) (2022-09-20)


### Continuous Integration

* **github:** release in my name ([faa7192](https://github.com/simongolms/gol.ms/commit/faa71922a253677d49a46a671d7eb823dd020a7a))


### Build System

* **deps:** update dependencies ([c749dce](https://github.com/simongolms/gol.ms/commit/c749dce2f7b5acd9e9a6398495e20362d0aa9fc8))

## [1.1.9](https://github.com/simongolms/gol.ms/compare/v1.1.8...v1.1.9) (2022-06-30)


### Build System

* **husky:** fix commit-msg hook to handle git parameter ([a3ba6a4](https://github.com/simongolms/gol.ms/commit/a3ba6a4ee78aea549201a92749685543146e25c3))
* **deps:** update dependencies ([bd448b5](https://github.com/simongolms/gol.ms/commit/bd448b55dd9ce56a737437d48c51af6d51d164e6))

## [1.1.8](https://github.com/simongolms/gol.ms/compare/v1.1.7...v1.1.8) (2022-06-20)


### Build System

* **deps:** update dependencies ([c1e1d6b](https://github.com/simongolms/gol.ms/commit/c1e1d6bd89b51700bea3c2b71f4852e8ff658765))

## [1.1.7](https://github.com/simongolms/gol.ms/compare/v1.1.6...v1.1.7) (2022-06-11)


### Bug Fixes

* **types:** add children type ([c4a3e8a](https://github.com/simongolms/gol.ms/commit/c4a3e8a51c2c3207813ee0868258206164549cee))


### Code Refactoring

* remove obsolete configuraiton files ([9eae658](https://github.com/simongolms/gol.ms/commit/9eae65839aa6eb37a3c3c549633bc53d07c7c7d3))


### Build System

* **tailwind:** add type annotation to config file ([1abc7cf](https://github.com/simongolms/gol.ms/commit/1abc7cf4be92eee3b1a53110cf30b8ef00b1e034))
* **lint:** remove custom sonarjs rules ([d3e9588](https://github.com/simongolms/gol.ms/commit/d3e9588930f3fd1829e817323b208a8f7b722ece))
* update author information ([19cf498](https://github.com/simongolms/gol.ms/commit/19cf49899b77ea1a76d383eeadbedb159d94a5ac))
* **deps:** update dev dependencies ([6890521](https://github.com/simongolms/gol.ms/commit/68905216c24995d80a1fe07d96532cb1d38ea96c))
* **deps:** update dev dependencies ([f75d4d9](https://github.com/simongolms/gol.ms/commit/f75d4d9bf8779a7fec7158dd3c11abdce7d3ad78))
* update git hooks ([b84d24a](https://github.com/simongolms/gol.ms/commit/b84d24a8ef46d20c180e5b89d569c804c3854da5))
* **deps:** update lint dependencies ([dd3d728](https://github.com/simongolms/gol.ms/commit/dd3d72895be79e15cf1124f0852582e876496db2))
* **deps:** update prod dependencies ([f4ad258](https://github.com/simongolms/gol.ms/commit/f4ad258aaf0834c01577f2d99fc44944574bffe8))
* **deps:** update types dependencies ([d8aa8be](https://github.com/simongolms/gol.ms/commit/d8aa8beb1c7a190c4299e3f39e8d337f2bd0d209))


### Styles

* **lint:** sort object keys in natural insensitive ascending order ([aed7d12](https://github.com/simongolms/gol.ms/commit/aed7d1297a15586d0980db65fcbd5dcc3771b8d6))
* sorting ([cb44d51](https://github.com/simongolms/gol.ms/commit/cb44d5170a3012626fd9cf89f632104e24ba2596))

### [1.1.6](https://github.com/simongolms/gol.ms/compare/v1.1.5...v1.1.6) (2022-03-31)


### Build System

* set up code scanning alerts ([0ccf4be](https://github.com/simongolms/gol.ms/commit/0ccf4be5c435b68ac5829285242e5e86f79d1105))

### [1.1.5](https://github.com/simongolms/gol.ms/compare/v1.1.4...v1.1.5) (2022-03-31)


### Styles

* fix eslint rules ([bbc99a4](https://github.com/simongolms/gol.ms/commit/bbc99a48d40185d377e35ca3e6df9c120b2a0a0b))


### Continuous Integration

* **release:** update semantic-release configuration ([4e3b100](https://github.com/simongolms/gol.ms/commit/4e3b10075c637b7a08fe5bf5d62e82607c9b55a3))


### Build System

* **deps:** bump next from 11.0.0 to 11.1.1 ([e7171c0](https://github.com/simongolms/gol.ms/commit/e7171c01db10637ae356d1c29ea1634ee2a9cd7a))
* **deps:** downgrade eslint dependencies ([1828a32](https://github.com/simongolms/gol.ms/commit/1828a329cb5b7b05487d11117a01b06f29d2982f))
* move lint-stage config into extra file ([0f8cb3b](https://github.com/simongolms/gol.ms/commit/0f8cb3bfa56f15ea4e2e8e1ff35b1b1621c4607d))
* **deps:** update commitlint dependencies ([d3eae1e](https://github.com/simongolms/gol.ms/commit/d3eae1e829faf0d81405ffdfac454f72354226d6))
* **eslint:** update configuration ([5bf19f2](https://github.com/simongolms/gol.ms/commit/5bf19f2b1e9efa429f6a60654f6646c1fb6084ab))
* **deps:** update css dependencies ([6745cac](https://github.com/simongolms/gol.ms/commit/6745cacbfa2b62ca73ac45975ff55583e452b8c4))
* **deps:** update dev dependencies ([766f4d1](https://github.com/simongolms/gol.ms/commit/766f4d1ddad4cd414b4103c360a598894e9075dd))
* **deps:** update git linter dependencies ([d82d223](https://github.com/simongolms/gol.ms/commit/d82d223ae7633c369aa515acbdf112c0a6c68bca))
* **deps:** update icons dependencies ([d04c536](https://github.com/simongolms/gol.ms/commit/d04c536a9b8ccf5f832ae5bd730e80115b7d7295))
* **deps:** update lint dependencies ([9b85634](https://github.com/simongolms/gol.ms/commit/9b85634961cb97f1910713b90cbeee824ea2dde9))
* **deps:** update lint dependencies ([66972bf](https://github.com/simongolms/gol.ms/commit/66972bf94984ac4f7a6745050b6be57ddf7a8ca2))
* **deps:** update linter dependencies ([9e1da2a](https://github.com/simongolms/gol.ms/commit/9e1da2abac3cd8026f29cd3d9b2d0ece51407062))
* **deps:** update linter dependencies ([fdb32d6](https://github.com/simongolms/gol.ms/commit/fdb32d66f498049e4ce22720a4f37b4afd916f32))
* **deps:** update linter dependencies ([79e3f48](https://github.com/simongolms/gol.ms/commit/79e3f480113402ca5a2cfb24d13edc1d18ba0ec7))
* **deps:** update linter dependencies ([ae2ea98](https://github.com/simongolms/gol.ms/commit/ae2ea981c8262c667eca00e2fcae4a3c9b6f3304))
* **deps:** update linter dependencies ([1e077b3](https://github.com/simongolms/gol.ms/commit/1e077b358ad3939670f6ae19328941229bca8505))
* **deps:** update next dependencies ([b60b54a](https://github.com/simongolms/gol.ms/commit/b60b54ad4b8bf8892625a6011d903cf720e96730))
* **deps:** update next dependencies ([1e91f10](https://github.com/simongolms/gol.ms/commit/1e91f10182fb8941f792b31ff5ba8aa3465d4796))
* **deps:** update next dependencies ([bb202bd](https://github.com/simongolms/gol.ms/commit/bb202bdae2ef5961bca84cf69387566e02226c14))
* **deps:** update next dependencies ([3babe67](https://github.com/simongolms/gol.ms/commit/3babe67dad7b1260f629e5dd5a910f3c1224478f))
* **deps:** update next dependencies ([9ceecf4](https://github.com/simongolms/gol.ms/commit/9ceecf43669e2806b0b5ebfeb8e73d9a28ff3208))
* **deps:** update next dependencies ([855f236](https://github.com/simongolms/gol.ms/commit/855f236cc11e37cb2740e166f8d46da4945fb235))
* **deps:** update nextjs dependencies ([6bea2c0](https://github.com/simongolms/gol.ms/commit/6bea2c0dc9147d90b34b8558dfa8aa2f7597696f))
* **deps:** update prettier dependencies ([90cd8d8](https://github.com/simongolms/gol.ms/commit/90cd8d8622675b646ef5d70b338f991b714eb9cc))
* **deps:** update react dependencies ([2ccc1b1](https://github.com/simongolms/gol.ms/commit/2ccc1b1620661f825a122c74e5e99ea4153babcf))
* **deps:** update release dependencies ([095b22c](https://github.com/simongolms/gol.ms/commit/095b22cdb746e57de66d649f0fe098fd41f704ac))
* **ci:** update release workflow ([082b176](https://github.com/simongolms/gol.ms/commit/082b1764041ab8078e2da678e29417479312f2c1))
* **scripts:** update repair script ([c069fd6](https://github.com/simongolms/gol.ms/commit/c069fd6fb800fb00b6141359925c3d9254d0b947))
* **deps:** update semantic-release dependencies ([df8a83c](https://github.com/simongolms/gol.ms/commit/df8a83c45b58b295b5b596101dbce061b7c18206))
* **deps:** update semantic-release dependencies ([b41a7b5](https://github.com/simongolms/gol.ms/commit/b41a7b53f1e9bc58a1dd9ddf319f5e63b7f4e0be))
* **deps:** update tailwind dependencies ([468b7a9](https://github.com/simongolms/gol.ms/commit/468b7a9a67e2a191d56dc51af321b6eaaeae3c5e))
* **deps:** update types dependencies ([ebd8036](https://github.com/simongolms/gol.ms/commit/ebd8036cda07ff04ba9546d73a12e0920ff31693))
* **deps:** update types dependencies ([42ea3d4](https://github.com/simongolms/gol.ms/commit/42ea3d4f6eeef170bdd01d3656e60b4fd256e5d3))
* **deps:** update types dependencies ([a9d16e3](https://github.com/simongolms/gol.ms/commit/a9d16e3567a6f02f80f4547e5fdea48002c74c7b))
* **deps:** update types dependencies ([dd62c55](https://github.com/simongolms/gol.ms/commit/dd62c55e84be23b123a658086dfbe2c9e419a481))
* **deps:** update types dependencies ([1c96969](https://github.com/simongolms/gol.ms/commit/1c9696967603e8112c775c3222a2ca3d10e01654))
* **deps:** update types dependencies ([9b0a332](https://github.com/simongolms/gol.ms/commit/9b0a332412a3aced693cb63f69c62e9a6b916224))
* **deps:** update typescript dependencies ([e714a34](https://github.com/simongolms/gol.ms/commit/e714a3405135420c085b992efa5c8967560ac058))
* **deps:** use exact version of dependencies ([2771212](https://github.com/simongolms/gol.ms/commit/2771212d31c040c94c6beefc2464892178eeb927))

## [1.1.4](https://github.com/simongolms/gol.ms/compare/v1.1.3...v1.1.4) (2021-06-17)


### Bug Fixes

* viewport height on mobile (ios) browser ([db9b58f](https://github.com/simongolms/gol.ms/commit/db9b58f1832569bda854cf700816def6253d4934))

## [1.1.3](https://github.com/simongolms/gol.ms/compare/v1.1.2...v1.1.3) (2021-05-27)


### Bug Fixes

* improve cursor height ([bce2500](https://github.com/simongolms/gol.ms/commit/bce250086ef2b2f6a6c7f2043f1954756184b644))

## [1.1.2](https://github.com/simongolms/gol.ms/compare/v1.1.1...v1.1.2) (2021-05-27)


### Bug Fixes

* set body background color to match image ([3b61796](https://github.com/simongolms/gol.ms/commit/3b61796ed8daf7a28eb8a5908acc8e594cd69d5d))

## [1.1.1](https://github.com/simongolms/gol.ms/compare/v1.1.0...v1.1.1) (2021-05-27)


### Bug Fixes

* **sso:** reduce background image size ([ccec29e](https://github.com/simongolms/gol.ms/commit/ccec29e164f2b7da15fd15f05f03cac6df4273e2))

# [1.1.0](https://github.com/simongolms/gol.ms/compare/v1.0.0...v1.1.0) (2021-05-27)


### Features

* **accessibility:** add aria labels to buttons and links ([4120830](https://github.com/simongolms/gol.ms/commit/41208304d390d764612949bbf259acf975a4306c))

# 1.0.0 (2021-05-27)


### Bug Fixes

* increase button size and distance for better accessibility ([6ba295f](https://github.com/simongolms/gol.ms/commit/6ba295f6a2ddff66bdff12e918840e09dcdf7b0a))
* **ssr:** render seo friendly ([7e40af8](https://github.com/simongolms/gol.ms/commit/7e40af835ca45619abf1a21a4851c4a214e8bee1))


### Features

* add blinking cursor to description ([6b2fab1](https://github.com/simongolms/gol.ms/commit/6b2fab17f8dbfad032aaae51f027502d5daec2a1))
* **style:** Replace emotion with styled-component ([c6d733c](https://github.com/simongolms/gol.ms/commit/c6d733c1dc859f186633f7d8941ab4dccd7c3a14))
