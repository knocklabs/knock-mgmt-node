# Changelog

## [0.52.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.51.0...v0.52.0) (2027-01-01)


### Features

* Add API log listing and lookup by request ID (v0.1.1881) ([6609708](https://github.com/knocklabs/knock-mgmt-node/commit/66097088041f126e246bab0a07d84c633462fabe))
* add channel upsert, validate, and delete plus message type archive controls (v0.1.1882) ([2ee4a2b](https://github.com/knocklabs/knock-mgmt-node/commit/2ee4a2bf3f119298eb5bc94c8fd6c9da12d2bfba))
* Commit responses now include promoted_at, the time a promote copied a commit (v0.1.1875) ([f3820b6](https://github.com/knocklabs/knock-mgmt-node/commit/f3820b6bead7660c2ed3212f50ec038968b45e4a))

## [0.51.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.50.0...v0.51.0) (2026-12-29)


### Features

* Add analytics retrieval for messages, broadcasts, channels, guides, and workflows (v0.1.1872) ([65c59a7](https://github.com/knocklabs/knock-mgmt-node/commit/65c59a7268f272db47a7f24d39664bd2d89f98ca))
* add API key and signing key management, plus more warehouse connection types (v0.1.1869) ([b5c268e](https://github.com/knocklabs/knock-mgmt-node/commit/b5c268e78c1a3d8c41ab9481e10aecd51cc5764c))
* Archive, unarchive, set default, and discard changes for email layouts (v0.1.1860) ([b61f25b](https://github.com/knocklabs/knock-mgmt-node/commit/b61f25b09e1d0f0d9b657de1db1491b66ad926c9))
* List warehouse sync runs can now return the system_issue status (v0.1.1863) ([cb090e4](https://github.com/knocklabs/knock-mgmt-node/commit/cb090e41c4df53ae1a433e0720c898313b53c211))
* update mapi spec to v0.1.1861 ([fa87baa](https://github.com/knocklabs/knock-mgmt-node/commit/fa87baa5f855a3adeb4fd0787600ab8d9842c223))
* update mapi spec to v0.1.1865 ([6a06721](https://github.com/knocklabs/knock-mgmt-node/commit/6a06721d979960dde7c087443064725cfbffc0a9))

## [0.50.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.49.0...v0.50.0) (2026-12-21)


### Features

* add audience update steps and reusable step links to workflows and broadcasts (v0.1.1854) ([9ef6293](https://github.com/knocklabs/knock-mgmt-node/commit/9ef629350ab6455797e02b3fc33c1038f112b7e5))
* Add translation archive, discard, and unarchive methods plus guide and workflow options (v0.1.1859) ([34e5d60](https://github.com/knocklabs/knock-mgmt-node/commit/34e5d603ed80cd7b5f8c9d989f59c514935a2a3f))
* Broadcast workflows can now include data, object, tenant, user, and wait-for-event steps (v0.1.1850) ([8e00016](https://github.com/knocklabs/knock-mgmt-node/commit/8e0001631aba8dd76af7670c447a16e4d89b930a))
* check translation integration access and list sync runs with did_not_finish status (v0.1.1852) ([e8c77b3](https://github.com/knocklabs/knock-mgmt-node/commit/e8c77b34d5308b9850289db550a48c7ff32210bd))


### Bug Fixes

* audit log listing can filter entries by integration request source (v0.1.1853) ([9984e93](https://github.com/knocklabs/knock-mgmt-node/commit/9984e93fee50c2ad0ff515c1636d925359a5ae50))

## [0.49.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.48.0...v0.49.0) (2026-12-09)


### Features

* Add integration_source_key to workflow event triggers for upserts and validation (v0.1.1845) ([4c7f991](https://github.com/knocklabs/knock-mgmt-node/commit/4c7f99160a826fe26d34ca09db051f8057cf26e3))
* Run broadcasts and workflows from a specific message-sending step by ref (v0.1.1847) ([60fcead](https://github.com/knocklabs/knock-mgmt-node/commit/60fcead256dd507824472210449be734c2c5ccff))
* update mapi spec to v0.1.1843 ([51c3778](https://github.com/knocklabs/knock-mgmt-node/commit/51c377829c134fd0f0aae18b231c97e82504ab0e))
* Upsert message types can now set the optional preserve_semver flag (v0.1.1848) ([63c0b57](https://github.com/knocklabs/knock-mgmt-node/commit/63c0b57f129d7696df2ac0d6a2f8cb9e9fe79f5e))

## [0.48.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.47.0...v0.48.0) (2026-12-02)


### Features

* add discard, revert, archive, and proof-of-work account creation (v0.1.1812) ([6b9918e](https://github.com/knocklabs/knock-mgmt-node/commit/6b9918e0e9f665076c7753903815cabf9252a66a))
* add listing and retrieving channel providers with their settings (v0.1.1825) ([8d52217](https://github.com/knocklabs/knock-mgmt-node/commit/8d52217a8e7f0bee9dcf4a4cb71dd0be43e7a083))
* add warehouse upsert, archive, connection test, and sync retry methods (v0.1.1833) ([957139c](https://github.com/knocklabs/knock-mgmt-node/commit/957139c587fff844bded44819bb4002ad9f66e50))
* Create, update, and delete environments and delete sources via the SDK (v0.1.1813) ([884428a](https://github.com/knocklabs/knock-mgmt-node/commit/884428acb894d1f5549ead4ff65435e736025503))
* update mapi spec to v0.1.1822 ([cb6d470](https://github.com/knocklabs/knock-mgmt-node/commit/cb6d47034b47b6fa0ed4913d3e771f946d7fb31d))


### Bug Fixes

* cap audience segments and conditions at 10 items in upsert and validate (v0.1.1829) ([35a0293](https://github.com/knocklabs/knock-mgmt-node/commit/35a0293aaa9baa6835626374801be4d63332abaa))

## [0.47.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.46.1...v0.47.0) (2026-11-17)


### Features

* Add archive, unarchive, and discard changes for partials (v0.1.1793) ([c5e7f5d](https://github.com/knocklabs/knock-mgmt-node/commit/c5e7f5d627beec04ed151904ba0af0b3814a2374))
* Add headless account creation and warehouse sync management (v0.1.1788) ([ac565fa](https://github.com/knocklabs/knock-mgmt-node/commit/ac565fa391e80fc7309db57e5713424465087a88))
* Archive, unarchive, and discard changes for workflows and guides, plus exit criteria on workflows (v0.1.1792) ([e6f1088](https://github.com/knocklabs/knock-mgmt-node/commit/e6f1088d27aa68b23b94aa690a71cac9a7109cdb))
* Send feedback to Knock and read headless account usage limits (v0.1.1804) ([459904e](https://github.com/knocklabs/knock-mgmt-node/commit/459904e974073ad7535402f3e823da067d5d6e21))


### Chores

* rename warehouse sync SDK methods to match other resources ([9d52322](https://github.com/knocklabs/knock-mgmt-node/commit/9d523222810f468bc8ca1f47879fbc119b910204))

## [0.46.1](https://github.com/knocklabs/knock-mgmt-node/compare/v0.46.0...v0.46.1) (2026-11-09)


### Bug Fixes

* remove goal attachment from guides, broadcasts, and workflows (v0.1.1771) ([3acc623](https://github.com/knocklabs/knock-mgmt-node/commit/3acc623fe61f692b597f500aedd5ea8427e89bc2))


### Chores

* **KNO-16602:** moves CI and npm publishing to Node 26 ([#3](https://github.com/knocklabs/knock-mgmt-node/issues/3)) ([9bb2617](https://github.com/knocklabs/knock-mgmt-node/commit/9bb2617273848f48b2b28fd838e4d692528abf1e))

## [0.46.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.45.0...v0.46.0) (2026-11-05)


### Features

* Exchange for API key accepts an optional type query parameter (v0.1.1768) ([a27c3a7](https://github.com/knocklabs/knock-mgmt-node/commit/a27c3a7c7bc8a4ebf7cfe1d0259cab2bcb668a36))

## [0.45.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.44.0...v0.45.0) (2026-11-04)


### Features

* add get and upsert environment defaults for environments (v0.1.1766) ([c245b1a](https://github.com/knocklabs/knock-mgmt-node/commit/c245b1a0f84c0dad378599dc040f41982a6db448))

## [0.44.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.43.0...v0.44.0) (2026-11-03)


### Features

* Attach goals to workflows, guides, and broadcasts, and list or detach them (v0.1.1758) ([6862eb4](https://github.com/knocklabs/knock-mgmt-node/commit/6862eb44fda1899078659993fa4caf76f7100641))
* Run a broadcast or workflow for a single message-sending channel step (v0.1.1732) ([3924d65](https://github.com/knocklabs/knock-mgmt-node/commit/3924d65e3067403f2842994f5ace8563ed082dbe))
* update mapi spec to v0.1.1727 ([c53491c](https://github.com/knocklabs/knock-mgmt-node/commit/c53491c22c6bad513cac60ace689b35fe03c3433))
* update mapi spec to v0.1.1741 ([53647de](https://github.com/knocklabs/knock-mgmt-node/commit/53647de01cb36e4e9d8040fe289ac58bee1a88ea))
* update mapi spec to v0.1.1743 ([ac8a7d6](https://github.com/knocklabs/knock-mgmt-node/commit/ac8a7d64b4bd4800865e3b7c311dfb35b17eacc5))

## [0.43.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.42.0...v0.43.0) (2026-10-21)


### Features

* Add asset creation, upload requests, and archiving (v0.1.1711) ([fd72e3d](https://github.com/knocklabs/knock-mgmt-node/commit/fd72e3d8299fed1fd5478c0ce2fe2444e5e0eb18))
* Add webhook management and workflow trigger events to the SDK (v0.1.1716) ([7519cc3](https://github.com/knocklabs/knock-mgmt-node/commit/7519cc324beaca6682ab1e35bbd8f85c93c5ef34))
* update mapi spec to v0.1.1702 ([d7d2da1](https://github.com/knocklabs/knock-mgmt-node/commit/d7d2da171cbd372125b8301475d94f57d6c17718))

## [0.42.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.41.0...v0.42.0) (2026-10-15)


### Features

* update mapi spec to v0.1.1692 ([e818dda](https://github.com/knocklabs/knock-mgmt-node/commit/e818ddadd2d55dbb1dc730bd5bf1f2a5c54e533f))
* update mapi spec to v0.1.1696 ([f4564e0](https://github.com/knocklabs/knock-mgmt-node/commit/f4564e005a85ae9193094530a7b9fb478ce6f688))
* update mapi spec to v0.1.1700 ([6210f33](https://github.com/knocklabs/knock-mgmt-node/commit/6210f33ae711c96a8d39fbad328a48f343426f4b))

## [0.41.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.40.0...v0.41.0) (2026-10-13)


### Features

* update mapi spec to v0.1.1683 ([e03b867](https://github.com/knocklabs/knock-mgmt-node/commit/e03b8670f3b4b5df962dd6490a06b4a85c5b2d9a))
* update mapi spec to v0.1.1684 ([1e66039](https://github.com/knocklabs/knock-mgmt-node/commit/1e66039f2f9a01d3a2f722319fe5ab1bf7d5773e))

## [0.40.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.39.0...v0.40.0) (2026-10-12)


### Features

* update mapi spec to v0.1.1680 ([b103f77](https://github.com/knocklabs/knock-mgmt-node/commit/b103f772874d02cbbbb44cf8386e126e23a63eb8))

## [0.39.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.38.0...v0.39.0) (2026-10-08)


### Features

* update mapi spec to v0.1.1677 ([3ca3da8](https://github.com/knocklabs/knock-mgmt-node/commit/3ca3da845a2bcb8041cd28933facfed4638022f3))

## [0.38.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.37.0...v0.38.0) (2026-10-06)


### Features

* update mapi spec to v0.1.1663 ([f5d3610](https://github.com/knocklabs/knock-mgmt-node/commit/f5d36105b49c11b079511db6b8d8e7dd80ebcd31))
* update mapi spec to v0.1.1664 ([6ce65ee](https://github.com/knocklabs/knock-mgmt-node/commit/6ce65ee676234b119e6c5328945c8e6d50b00fbd))
* update mapi spec to v0.1.1671 ([e1228fa](https://github.com/knocklabs/knock-mgmt-node/commit/e1228faca5a6f27e7f5c52b312d9d567e563195a))

## [0.37.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.36.0...v0.37.0) (2026-09-30)


### Features

* update mapi spec to v0.1.1662 ([ccf710e](https://github.com/knocklabs/knock-mgmt-node/commit/ccf710e734646f09a6503070910c98b12e20f8e9))

## [0.36.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.35.0...v0.36.0) (2026-09-22)


### Features

* update mapi spec to v0.1.1626 ([31026c7](https://github.com/knocklabs/knock-mgmt-node/commit/31026c781dfe9341b8872ec9c8b20c9b9e2e81c6))
* update mapi spec to v0.1.1628 ([4910aa3](https://github.com/knocklabs/knock-mgmt-node/commit/4910aa3ee1198faad4ed08814c09a5f77990c522))
* update mapi spec to v0.1.1634 ([b193e51](https://github.com/knocklabs/knock-mgmt-node/commit/b193e513c863c8be382e46b472dbdca82770aa7c))
* update mapi spec to v0.1.1636 ([61bf32a](https://github.com/knocklabs/knock-mgmt-node/commit/61bf32ab15d1dae25b6d3acbf6cdb1d92cfd9482))
* update mapi spec to v0.1.1641 ([e3a22ee](https://github.com/knocklabs/knock-mgmt-node/commit/e3a22eec27ba0b8ed4a3963a84e62c9d5c597c68))
* update mapi spec to v0.1.1645 ([b6b0c47](https://github.com/knocklabs/knock-mgmt-node/commit/b6b0c47836f831d1549dd052c585a4fad955877f))

## [0.35.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.34.0...v0.35.0) (2026-09-08)


### Features

* update mapi spec to v0.1.1624 ([c0473ee](https://github.com/knocklabs/knock-mgmt-node/commit/c0473ee33188dfd6f28b59aabe64666291039469))

## [0.34.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.33.0...v0.34.0) (2026-09-03)


### Features

* **stlc:** refresh MAPI stainless config with stlc autoconfig ([29a8acb](https://github.com/knocklabs/knock-mgmt-node/commit/29a8acb74b269ea5dc10473074f165fc70642b8e))
* update mapi spec to v0.1.1545 ([d4c3ef1](https://github.com/knocklabs/knock-mgmt-node/commit/d4c3ef1e7e3c123f5a7614615e1f1969c37cbe5c))
* update mapi spec to v0.1.1546 ([64da604](https://github.com/knocklabs/knock-mgmt-node/commit/64da60439737dc13ed2fbef4bd83df7ec7abb77b))
* update mapi spec to v0.1.1548 ([6324be0](https://github.com/knocklabs/knock-mgmt-node/commit/6324be060f5eb874836acbd40e06ccafdc0d9ffb))
* update mapi spec to v0.1.1551 ([41ba460](https://github.com/knocklabs/knock-mgmt-node/commit/41ba4601f2a7fb32713aeabd539a2f8af4d06c4a))
* update mapi spec to v0.1.1581 ([255f0e8](https://github.com/knocklabs/knock-mgmt-node/commit/255f0e8b4829adeb2cc2af09ca0b7f2624a1a0fd))
* update mapi spec to v0.1.1586 ([d1b3400](https://github.com/knocklabs/knock-mgmt-node/commit/d1b3400050e453b24efcf36939e0135ce7fd0d54))
* update mapi spec to v0.1.1588 ([5fb7fc2](https://github.com/knocklabs/knock-mgmt-node/commit/5fb7fc2fe0ec7baa404a861ffebc0c770792b438))
* update mapi spec to v0.1.1593 ([80f18f0](https://github.com/knocklabs/knock-mgmt-node/commit/80f18f0bf3dd74ab5de90f0b28612230ea13a308))
* update mapi spec to v0.1.1595 ([dc076a4](https://github.com/knocklabs/knock-mgmt-node/commit/dc076a4dd88b19a5360f8e08215b3be7064e1d24))
* update mapi spec to v0.1.1596 ([f0e8302](https://github.com/knocklabs/knock-mgmt-node/commit/f0e83022bf1077c424f9c0e57572c573dd26b91b))
* update mapi spec to v0.1.1607 ([8f11801](https://github.com/knocklabs/knock-mgmt-node/commit/8f11801ffa1cb945dcb442a4f7a617be0ba95f34))
* update mapi spec to v0.1.1616 ([7930ad8](https://github.com/knocklabs/knock-mgmt-node/commit/7930ad885b08416586eb3077f8cd57d16a22f863))
* update mapi spec to v0.1.1617 ([4c2d70d](https://github.com/knocklabs/knock-mgmt-node/commit/4c2d70d9867bf9cc78c1774dc2bb25ca3b8e1829))


### Chores

* add CODEOWNERS with @knocklabs/product as default owner ([3566b81](https://github.com/knocklabs/knock-mgmt-node/commit/3566b8188897872cf3b852542c9e85e6f84c72bb))
* forward SDK_WRITE_TOKEN to the back-sync workflow ([631dfe0](https://github.com/knocklabs/knock-mgmt-node/commit/631dfe031d493e5ba4023e0aacabce58b223d973))
* reconcile orphaned sealed commit after release back-sync ([58dff7a](https://github.com/knocklabs/knock-mgmt-node/commit/58dff7a76a5fd2a17646886e4661ece0bb824e67))

## [0.33.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.32.0...v0.33.0) (2026-07-16)


### Features

* set publish release settings ([47a80e7](https://github.com/knocklabs/knock-mgmt-node/commit/47a80e7411310d1461d9fc3f89a12438f4dfabf2))
* update mapi spec to v0.1.1514 ([52f2e48](https://github.com/knocklabs/knock-mgmt-node/commit/52f2e48619f91cd2a972e2fd358971d6203f97f1))
* update mapi spec to v0.1.1524 ([ccf4a26](https://github.com/knocklabs/knock-mgmt-node/commit/ccf4a26588d455ef8a680705c62a6ab1bfcd7ca3))


### Chores

* set the same query_settings from api ([da75d5c](https://github.com/knocklabs/knock-mgmt-node/commit/da75d5c7218e3dbc9155009c9bdfb85da766338c))
* stainless migration test changes ([df83ac7](https://github.com/knocklabs/knock-mgmt-node/commit/df83ac79c813a7559a5c6cc7415c6b7550f18bb0))
* trivial test changes ([0641a34](https://github.com/knocklabs/knock-mgmt-node/commit/0641a344bdc0efcc6c29a4f4b88baceb7881bf58))

## 0.32.0 (2026-07-09)

Full Changelog: [v0.31.0...v0.32.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.31.0...v0.32.0)

### Features

* **api:** api update ([325eaaa](https://github.com/knocklabs/knock-mgmt-node/commit/325eaaa60a8347544e1e6a03b7773216d7bd6560))
* **api:** api update ([b0b4add](https://github.com/knocklabs/knock-mgmt-node/commit/b0b4add2d02c5b8bc3dbf1c8de311b35b13dffea))

## 0.31.0 (2026-07-01)

Full Changelog: [v0.30.0...v0.31.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.30.0...v0.31.0)

### Features

* **api:** api update ([36e00fc](https://github.com/knocklabs/knock-mgmt-node/commit/36e00fc14fb82f773335088b495aa73aa840f31c))
* **api:** api update ([9c9e391](https://github.com/knocklabs/knock-mgmt-node/commit/9c9e39103e5a858b0b03dace3565289c0c16e752))
* **api:** api update ([20413b9](https://github.com/knocklabs/knock-mgmt-node/commit/20413b9d43827ac6db794e9c12c0290c2275a016))
* **api:** api update ([54a7666](https://github.com/knocklabs/knock-mgmt-node/commit/54a766619506ab275def3f57cc0e06b9abd4114f))
* **api:** api update ([398c078](https://github.com/knocklabs/knock-mgmt-node/commit/398c078a43914beb607b2989c977519d24db4eb2))
* **api:** api update ([4b50940](https://github.com/knocklabs/knock-mgmt-node/commit/4b509409f5378642d0e41f379c33647070a86431))
* **api:** api update ([6229305](https://github.com/knocklabs/knock-mgmt-node/commit/6229305a3f2eb2290550a276bc84e96a1142254f))
* **api:** api update ([6b272a1](https://github.com/knocklabs/knock-mgmt-node/commit/6b272a11595c2fe2d00cf42179c47a638be520f6))
* **api:** api update ([3a27f1e](https://github.com/knocklabs/knock-mgmt-node/commit/3a27f1e15dcf3bb412922af47bcb6ead51ebddee))
* **api:** api update ([9d7375a](https://github.com/knocklabs/knock-mgmt-node/commit/9d7375a62ad059527f34d0abe149a48fd3094f74))
* **api:** api update ([2bb366a](https://github.com/knocklabs/knock-mgmt-node/commit/2bb366af709cbd14c4bd191dd1358d1d6751695c))
* **api:** api update ([5f2b194](https://github.com/knocklabs/knock-mgmt-node/commit/5f2b19437a149fbd76e099350cfad7815507959e))
* **api:** api update ([45104fc](https://github.com/knocklabs/knock-mgmt-node/commit/45104fcaa34048184dac3b312a141c85158233ed))
* **api:** api update ([f80aa5c](https://github.com/knocklabs/knock-mgmt-node/commit/f80aa5cd0b116f160220390016b28d64b90df64f))


### Bug Fixes

* **client:** send content-type header for requests with an omitted optional body ([4d29bde](https://github.com/knocklabs/knock-mgmt-node/commit/4d29bde4306129243f90406e90932b0777355272))

## 0.30.0 (2026-06-09)

Full Changelog: [v0.29.0...v0.30.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.29.0...v0.30.0)

### Features

* **api:** api update ([3ae3982](https://github.com/knocklabs/knock-mgmt-node/commit/3ae39821daf4e0495cfe9406bf5ea57a001c2e30))
* **api:** api update ([017da65](https://github.com/knocklabs/knock-mgmt-node/commit/017da6551d35bbbd8b529f452be7fd72b911a83e))
* **api:** api update ([764a99e](https://github.com/knocklabs/knock-mgmt-node/commit/764a99ea9f0ba385d91c8393074b4a11861604c5))
* **api:** api update ([0e360f7](https://github.com/knocklabs/knock-mgmt-node/commit/0e360f73785b32776857651577b7e10784e021c3))
* **api:** api update ([c8e5b8d](https://github.com/knocklabs/knock-mgmt-node/commit/c8e5b8da56ab488fade174b0c0830e1234e67d07))

## 0.29.0 (2026-06-03)

Full Changelog: [v0.28.0...v0.29.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.28.0...v0.29.0)

### Features

* **api:** api update ([e4c6a84](https://github.com/knocklabs/knock-mgmt-node/commit/e4c6a84240bb430cf63a643322473693f8806a3c))
* **api:** api update ([230ccdf](https://github.com/knocklabs/knock-mgmt-node/commit/230ccdf9bf142eceec3a6ca1c1675686883bb138))
* **api:** api update ([c40c402](https://github.com/knocklabs/knock-mgmt-node/commit/c40c4027feb051e90265cca0c36fe07c79cccae6))
* **api:** api update ([ce2e5a5](https://github.com/knocklabs/knock-mgmt-node/commit/ce2e5a52388b4822493df02816bd2d2df6afd053))
* **api:** api update ([64207c1](https://github.com/knocklabs/knock-mgmt-node/commit/64207c14c6d804cda39b2984424fa7ba67ac5418))
* **api:** api update ([055ebd9](https://github.com/knocklabs/knock-mgmt-node/commit/055ebd91709c540a0c63a282ba09dce69b71b940))
* **api:** api update ([f86ce5d](https://github.com/knocklabs/knock-mgmt-node/commit/f86ce5d38918de3c58024771e201c64c1160263b))

## 0.28.0 (2026-05-29)

Full Changelog: [v0.27.0...v0.28.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.27.0...v0.28.0)

### Features

* **api:** api update ([58f7e58](https://github.com/knocklabs/knock-mgmt-node/commit/58f7e58889efe4c0675b515b33f6e88895bca420))

## 0.27.0 (2026-05-28)

Full Changelog: [v0.26.0...v0.27.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.26.0...v0.27.0)

### Features

* **api:** api update ([4369e74](https://github.com/knocklabs/knock-mgmt-node/commit/4369e74479c74853a342a6dd8c0c3fff110bd653))

## 0.26.0 (2026-05-27)

Full Changelog: [v0.25.0...v0.26.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.25.0...v0.26.0)

### Features

* **api:** api update ([09a8288](https://github.com/knocklabs/knock-mgmt-node/commit/09a828829055ff7c28a444daf23c7faca4b21cab))
* **api:** api update ([32064f6](https://github.com/knocklabs/knock-mgmt-node/commit/32064f653e8431f72808281cc62a1a2b8afc7b0b))
* **api:** api update ([4474ad9](https://github.com/knocklabs/knock-mgmt-node/commit/4474ad9f328dd9a2b2ae95fbde2cf819bd5563f4))
* **api:** api update ([bf54517](https://github.com/knocklabs/knock-mgmt-node/commit/bf54517382635b9ef990b856298d02ad1ddcf3f5))
* **mapi:** adds data sources ([4eba7fb](https://github.com/knocklabs/knock-mgmt-node/commit/4eba7fb8859be24643da6ed6739e1c2db5a30160))
* support setting headers via env ([fe4cc69](https://github.com/knocklabs/knock-mgmt-node/commit/fe4cc6933c43d7667547c3cc59d79f00ae210675))


### Bug Fixes

* **typescript:** upgrade tsc-multi so that it works with Node 26 ([aed1b60](https://github.com/knocklabs/knock-mgmt-node/commit/aed1b60024a18767318025bf33bde25ebefd8100))


### Chores

* **format:** run eslint and prettier separately ([403db22](https://github.com/knocklabs/knock-mgmt-node/commit/403db2207567c3d8ed98377fd7ae76569b9d4581))
* **formatter:** run prettier and eslint separately ([46c4f6b](https://github.com/knocklabs/knock-mgmt-node/commit/46c4f6b6a352c208ba5f732f703ac03f0f35d360))
* **internal:** codegen related update ([f71d534](https://github.com/knocklabs/knock-mgmt-node/commit/f71d5348fc2a0d3a703a4a3f80e114fd9f3db1bd))
* **internal:** more robust bootstrap script ([2c4b35a](https://github.com/knocklabs/knock-mgmt-node/commit/2c4b35ac3ef32d75fcf308d9c8989bbf422413cd))
* redact api-key headers in debug logs ([32f0065](https://github.com/knocklabs/knock-mgmt-node/commit/32f0065c428eee6798819edbacaf04db3f439776))
* **tests:** remove redundant File import ([1364653](https://github.com/knocklabs/knock-mgmt-node/commit/13646533f1d0274b1fe923fcc11885e4bc13f1e4))

## 0.25.0 (2026-04-17)

Full Changelog: [v0.24.0...v0.25.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.24.0...v0.25.0)

### Features

* **api:** api update ([a7bf9f7](https://github.com/knocklabs/knock-mgmt-node/commit/a7bf9f70765e626eac725c53adbe741c3f8216de))

## 0.24.0 (2026-04-12)

Full Changelog: [v0.23.3...v0.24.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.23.3...v0.24.0)

### Features

* **api:** api update ([3ffa724](https://github.com/knocklabs/knock-mgmt-node/commit/3ffa724e1935ef75c757378af9c62b73c005af5b))
* **api:** manual updates ([2dc2642](https://github.com/knocklabs/knock-mgmt-node/commit/2dc26427135194a7f9a1fc2f85eb490f8f49dcbf))


### Chores

* **internal:** codegen related update ([aa2a86e](https://github.com/knocklabs/knock-mgmt-node/commit/aa2a86e09b67f5a54828bf7dcaafe6e31cd96486))

## 0.23.3 (2026-04-08)

Full Changelog: [v0.23.2...v0.23.3](https://github.com/knocklabs/knock-mgmt-node/compare/v0.23.2...v0.23.3)

### Chores

* **internal:** codegen related update ([be4d9df](https://github.com/knocklabs/knock-mgmt-node/commit/be4d9dfa47410ba90924cbd0566293e64ef02d5c))

## 0.23.2 (2026-03-31)

Full Changelog: [v0.23.1...v0.23.2](https://github.com/knocklabs/knock-mgmt-node/compare/v0.23.1...v0.23.2)

### Bug Fixes

* **internal:** gitignore generated `oidc` dir ([b063c05](https://github.com/knocklabs/knock-mgmt-node/commit/b063c05314ea5ffe3082dcf5667a8fbfe5db3a98))

## 0.23.1 (2026-03-27)

Full Changelog: [v0.23.0...v0.23.1](https://github.com/knocklabs/knock-mgmt-node/compare/v0.23.0...v0.23.1)

### Chores

* **ci:** skip lint on metadata-only changes ([dbb7ddc](https://github.com/knocklabs/knock-mgmt-node/commit/dbb7ddc3f5c7ef09752844faa92b790526728601))
* **internal:** codegen related update ([c6cae9a](https://github.com/knocklabs/knock-mgmt-node/commit/c6cae9a7343de8add1dffc5ed11bda30236501bc))
* **internal:** update gitignore ([4422412](https://github.com/knocklabs/knock-mgmt-node/commit/44224120eb7a5cee1569ca8908e0c559d0a7547a))

## 0.23.0 (2026-03-18)

Full Changelog: [v0.22.0...v0.23.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.22.0...v0.23.0)

### Features

* **api:** api update ([00f4aeb](https://github.com/knocklabs/knock-mgmt-node/commit/00f4aebd0a673b209f8357ea93d2769bb4a94b3f))


### Chores

* **internal:** tweak CI branches ([d8d4737](https://github.com/knocklabs/knock-mgmt-node/commit/d8d473758002352ea3aa8f35cfa2b7cc0a0f140e))

## 0.22.0 (2026-03-12)

Full Changelog: [v0.21.0...v0.22.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.21.0...v0.22.0)

### Features

* **api:** add variable get ([f3bfe23](https://github.com/knocklabs/knock-mgmt-node/commit/f3bfe23465d7051fd0d9463e5895e2066ae25500))
* **api:** api update ([1722bc4](https://github.com/knocklabs/knock-mgmt-node/commit/1722bc418ee0be3a9870c53a78c24dfe6788b50f))
* **api:** api update ([dede36e](https://github.com/knocklabs/knock-mgmt-node/commit/dede36e5050c3cdf45b514207058a2aaa9615a61))
* **api:** api update ([8b70ec6](https://github.com/knocklabs/knock-mgmt-node/commit/8b70ec6bee4d477ff87b47b23392f6e483b69e7d))

## 0.21.0 (2026-03-10)

Full Changelog: [v0.20.0...v0.21.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.20.0...v0.21.0)

### Features

* **api:** added audience methods and models ([8e30a4c](https://github.com/knocklabs/knock-mgmt-node/commit/8e30a4ce1da7d8fcc9c9be8eb6fdc0df088da241))
* **api:** added channel config ([88a7b26](https://github.com/knocklabs/knock-mgmt-node/commit/88a7b26f41d84d282a52e209f6f5649315ec2420))


### Chores

* **internal:** update dependencies to address dependabot vulnerabilities ([7b71575](https://github.com/knocklabs/knock-mgmt-node/commit/7b715759a5400930a0334b60653674029623cee2))

## 0.20.0 (2026-03-09)

Full Changelog: [v0.19.0...v0.20.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.19.0...v0.20.0)

### Features

* **api:** api update ([81c1860](https://github.com/knocklabs/knock-mgmt-node/commit/81c186084d93ef18d9262f1519ecc4b5a9dc585c))
* **api:** api update ([67ad71a](https://github.com/knocklabs/knock-mgmt-node/commit/67ad71a9cf06524a05bed6de3c435c5bcbd900a1))
* **api:** api update ([dc86246](https://github.com/knocklabs/knock-mgmt-node/commit/dc86246e2c5088220cf15cf9d13e62b513866f06))
* **api:** api update ([7d2c051](https://github.com/knocklabs/knock-mgmt-node/commit/7d2c051a07087baf6653d6843849f9dbdb4e9bb7))
* **api:** api update ([6934d9c](https://github.com/knocklabs/knock-mgmt-node/commit/6934d9c21115c2283572621094ef6a12b127d460))
* **api:** api update ([f1295c2](https://github.com/knocklabs/knock-mgmt-node/commit/f1295c2220f887ce61315dd26474c9d1f7e9ba13))
* **api:** manual updates ([b3b1b0b](https://github.com/knocklabs/knock-mgmt-node/commit/b3b1b0bdd6aa2b5698fc44353bacd268bbc0625a))
* **api:** manual updates ([e8eb7ca](https://github.com/knocklabs/knock-mgmt-node/commit/e8eb7ca0d15010ab763afc4f619096ebe60a9af0))
* **api:** manual updates ([c3ee088](https://github.com/knocklabs/knock-mgmt-node/commit/c3ee088be22ba0ffd9dc5e85cd8369804c185e18))
* **api:** manual updates ([4079a08](https://github.com/knocklabs/knock-mgmt-node/commit/4079a0886f8bfe1b5bfd0730c54997ff8485b02b))


### Bug Fixes

* **client:** preserve URL params already embedded in path ([a3bd9bf](https://github.com/knocklabs/knock-mgmt-node/commit/a3bd9bf44055c1250476518e6fcdb3bb1bf635a8))
* **docs/contributing:** correct pnpm link command ([74634f4](https://github.com/knocklabs/knock-mgmt-node/commit/74634f4a238af4a43930ffe49dda81d22da59bc7))
* fix request delays for retrying to be more respectful of high requested delays ([ce2575f](https://github.com/knocklabs/knock-mgmt-node/commit/ce2575f981e4f818b4c0d3d004ba19600da88481))


### Chores

* **ci:** skip uploading artifacts on stainless-internal branches ([575a6cc](https://github.com/knocklabs/knock-mgmt-node/commit/575a6cc379e1abcf61d60c095b71e34cb6aa860c))
* **docs:** add missing descriptions ([0e30ca7](https://github.com/knocklabs/knock-mgmt-node/commit/0e30ca7798bbcd3616fe44904439eba15aa0167a))
* **internal:** move stringifyQuery implementation to internal function ([fa3c9ed](https://github.com/knocklabs/knock-mgmt-node/commit/fa3c9ededaa43464f2146b32a171ebd297fb9e26))
* update SDK settings ([2f27e3d](https://github.com/knocklabs/knock-mgmt-node/commit/2f27e3d68a9e6116a7b175ef98b321d8c2f7c540))

## 0.19.0 (2026-02-19)

Full Changelog: [v0.18.0...v0.19.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.18.0...v0.19.0)

### Features

* **api:** api update ([803c3a7](https://github.com/knocklabs/knock-mgmt-node/commit/803c3a798ecf55b3d7de3585a7ed208b2c96b932))
* **api:** api update ([3efb8c0](https://github.com/knocklabs/knock-mgmt-node/commit/3efb8c0db439834e0710e9e94ae26ee5f9ae6771))


### Bug Fixes

* **client:** avoid removing abort listener too early ([c471992](https://github.com/knocklabs/knock-mgmt-node/commit/c471992f82fd7062e21d44466541c2c23d52affc))


### Chores

* **client:** restructure abort controller binding ([db78676](https://github.com/knocklabs/knock-mgmt-node/commit/db7867664631043bb1423a309936ebae89d4555d))
* **internal/client:** fix form-urlencoded requests ([0c73bc4](https://github.com/knocklabs/knock-mgmt-node/commit/0c73bc4ed78848658972f0a99fee5a5faebe3c69))
* **internal:** avoid type checking errors with ts-reset ([e983234](https://github.com/knocklabs/knock-mgmt-node/commit/e9832348775a10b0bebcdb69961da67fed9515b0))
* **internal:** fix pagination internals not accepting option promises ([98651ce](https://github.com/knocklabs/knock-mgmt-node/commit/98651ce0a31d7a6573a972f3717fd0b7c5b48b71))
* **internal:** remove mock server code ([ccb1c3b](https://github.com/knocklabs/knock-mgmt-node/commit/ccb1c3b0368fee540fa7cf3c9f6bdc4374b23c49))
* **test:** update skip reason message ([03044e2](https://github.com/knocklabs/knock-mgmt-node/commit/03044e2c03f753844731de6f21d29b960e0efd28))
* update mock server docs ([84d7fa2](https://github.com/knocklabs/knock-mgmt-node/commit/84d7fa2edb9e85ddf8b5d2a02ea617cffca0a75d))

## 0.18.0 (2026-02-03)

Full Changelog: [v0.17.1...v0.18.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.17.1...v0.18.0)

### Features

* **api:** api update ([99f2258](https://github.com/knocklabs/knock-mgmt-node/commit/99f2258173599bd7f745cbbe581af1101c33ea11))

## 0.17.1 (2026-02-02)

Full Changelog: [v0.17.0...v0.17.1](https://github.com/knocklabs/knock-mgmt-node/compare/v0.17.0...v0.17.1)

### Chores

* **client:** do not parse responses with empty content-length ([a5e4cb3](https://github.com/knocklabs/knock-mgmt-node/commit/a5e4cb3af96f550a818c0b051e120cff2ea08184))

## 0.17.0 (2026-02-02)

Full Changelog: [v0.16.1...v0.17.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.16.1...v0.17.0)

### Features

* **api:** api update ([e0a379a](https://github.com/knocklabs/knock-mgmt-node/commit/e0a379a511eb3d7242c6eba74616116b7bcbebf6))
* **api:** api update ([802d0bf](https://github.com/knocklabs/knock-mgmt-node/commit/802d0bfb9b42f944bd156ffb0d7bb4b750381fe8))
* **api:** api update ([36d7e68](https://github.com/knocklabs/knock-mgmt-node/commit/36d7e685ae68c57f4ecca3a66c498da4efd16d12))
* **api:** api update ([6757b0b](https://github.com/knocklabs/knock-mgmt-node/commit/6757b0be909d5a5c1fa831e1b1be72a45d4f9a0b))
* **api:** api update ([e197913](https://github.com/knocklabs/knock-mgmt-node/commit/e197913f2bbd90d18fe99ab1029019fe71359aba))
* **api:** api update ([e865718](https://github.com/knocklabs/knock-mgmt-node/commit/e865718a8daa38b02509807a797ef80934ed75f3))


### Bug Fixes

* **client:** avoid memory leak with abort signals ([525d222](https://github.com/knocklabs/knock-mgmt-node/commit/525d22226cc9b98ca0cc933b5c5bc447271f46fb))


### Chores

* **ci:** upgrade `actions/github-script` ([ea7490a](https://github.com/knocklabs/knock-mgmt-node/commit/ea7490a0ce1bc02b20f8a0f1800995facda5e04a))

## 0.16.1 (2026-01-16)

Full Changelog: [v0.16.0...v0.16.1](https://github.com/knocklabs/knock-mgmt-node/compare/v0.16.0...v0.16.1)

### Chores

* **internal:** update `actions/checkout` version ([b3ad0cb](https://github.com/knocklabs/knock-mgmt-node/commit/b3ad0cb9c81eabc4621fa1452e5bd1fc0b7da461))

## 0.16.0 (2026-01-15)

Full Changelog: [v0.15.0...v0.16.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.15.0...v0.16.0)

### Features

* **api:** api update ([c96f924](https://github.com/knocklabs/knock-mgmt-node/commit/c96f9240ac07457c9b1ff552f9d8994e4c592a0c))


### Chores

* **internal:** upgrade babel, qs, js-yaml ([987eb4e](https://github.com/knocklabs/knock-mgmt-node/commit/987eb4e6494a1e8345249e2154821b6f6cf5fc6e))

## 0.15.0 (2026-01-12)

Full Changelog: [v0.14.0...v0.15.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.14.0...v0.15.0)

### Features

* **api:** api update ([54c634a](https://github.com/knocklabs/knock-mgmt-node/commit/54c634a63b88ac9c44a383bb5f5882f99ef18881))

## 0.14.0 (2026-01-07)

Full Changelog: [v0.13.0...v0.14.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.13.0...v0.14.0)

### Features

* **api:** api update ([8a86ec2](https://github.com/knocklabs/knock-mgmt-node/commit/8a86ec2b05ce3383c2c2a202d1aeacf894a0011a))


### Bug Fixes

* **mcp:** correct code tool API endpoint ([83e5a2d](https://github.com/knocklabs/knock-mgmt-node/commit/83e5a2d39535e82edd1249b6a8c3bd7d04695b7f))
* **mcp:** return correct lines on typescript errors ([3ee46f6](https://github.com/knocklabs/knock-mgmt-node/commit/3ee46f62a1b8ce9b6c723228c076971961bd6924))


### Chores

* break long lines in snippets into multiline ([5719d62](https://github.com/knocklabs/knock-mgmt-node/commit/5719d625da45322bb64373cbc7c44925a7c03811))
* **internal:** codegen related update ([0b17103](https://github.com/knocklabs/knock-mgmt-node/commit/0b171039bb71b489bda318b438371f38ab718714))
* **internal:** codegen related update ([ce112d4](https://github.com/knocklabs/knock-mgmt-node/commit/ce112d4a5aef5e774b760438071059d189ab7681))
* **internal:** codegen related update ([a205861](https://github.com/knocklabs/knock-mgmt-node/commit/a2058613252bf5d6e6e8f1f246a4cc4c545cebcd))

## 0.13.0 (2025-12-02)

Full Changelog: [v0.12.0...v0.13.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.12.0...v0.13.0)

### Features

* **api:** add support for broadcasts ([7e4f82d](https://github.com/knocklabs/knock-mgmt-node/commit/7e4f82de2374ee913d15853ae59d47a3ac74a181))
* **api:** api update ([66e6306](https://github.com/knocklabs/knock-mgmt-node/commit/66e630644a8ad3a77ae62a10b37a07aa68253b77))
* **api:** api update ([7931746](https://github.com/knocklabs/knock-mgmt-node/commit/79317469fb67113ae54a60e69e7902106bb0fb98))


### Chores

* **client:** fix logger property type ([a503ca6](https://github.com/knocklabs/knock-mgmt-node/commit/a503ca62ae5dfa1216531456bfd467bfdc50f30a))
* **internal:** upgrade eslint ([0e8587c](https://github.com/knocklabs/knock-mgmt-node/commit/0e8587cad6adf89187f11bf069ec1c0b73034ed6))

## 0.12.0 (2025-11-12)

Full Changelog: [v0.11.0...v0.12.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.11.0...v0.12.0)

### Features

* **api:** manual updates ([ce4bbe5](https://github.com/knocklabs/knock-mgmt-node/commit/ce4bbe5c76f1457b2063d137521ba747c94e90c1))

## 0.11.0 (2025-11-11)

Full Changelog: [v0.10.0...v0.11.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.10.0...v0.11.0)

### Features

* **api:** api update ([39ac412](https://github.com/knocklabs/knock-mgmt-node/commit/39ac412ddac78bcdac00cd3a82947abb49d1c246))

## 0.10.0 (2025-10-28)

Full Changelog: [v0.9.0...v0.10.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.9.0...v0.10.0)

### Features

* **api:** api update ([ba80d27](https://github.com/knocklabs/knock-mgmt-node/commit/ba80d273abc982d7a703bf2f3b0c28513a7fd3c5))

## 0.9.0 (2025-10-28)

Full Changelog: [v0.8.0...v0.9.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.8.0...v0.9.0)

### Features

* **api:** add missing in-app feed step ([9a46683](https://github.com/knocklabs/knock-mgmt-node/commit/9a46683658a23734580f196b6dcac9a603eafdfa))
* **api:** add new guide methods ([ce72b5c](https://github.com/knocklabs/knock-mgmt-node/commit/ce72b5c2e8f6f79a0eaf08dc6ce2c287114f370c))
* **api:** api update ([54908bc](https://github.com/knocklabs/knock-mgmt-node/commit/54908bc1786c05991697b5b81f87803f5bc800a6))
* **api:** api update ([ad21d1a](https://github.com/knocklabs/knock-mgmt-node/commit/ad21d1a1e8b604b40eb0df3db1194e0a6e671ec3))
* **api:** api update ([56f081f](https://github.com/knocklabs/knock-mgmt-node/commit/56f081f8b55fcfc6937cbed2d8726aaef5890bd7))
* **api:** api update ([df1a549](https://github.com/knocklabs/knock-mgmt-node/commit/df1a5494d2adbcbf4784a74b9598277508a2b406))
* **api:** api update ([05cff4b](https://github.com/knocklabs/knock-mgmt-node/commit/05cff4b7c095a3030e0d4bc6d3b4ccbd674d6a18))
* **api:** api update ([1977c93](https://github.com/knocklabs/knock-mgmt-node/commit/1977c9333c33bbf3970e024132d7131e8ee79f78))
* **api:** api update ([3e9268f](https://github.com/knocklabs/knock-mgmt-node/commit/3e9268fc436cfac9d8fbaf936e32ecb274b6857e))


### Chores

* **internal:** use npm pack for build uploads ([bca1476](https://github.com/knocklabs/knock-mgmt-node/commit/bca14761169f6f940cdd8cfd4ba4e38a61ebeb1d))
* **jsdoc:** fix [@link](https://github.com/link) annotations to refer only to parts of the package‘s public interface ([45ddc1c](https://github.com/knocklabs/knock-mgmt-node/commit/45ddc1c528578801215816d3f92a3bc20c24b7c6))

## 0.8.0 (2025-10-02)

Full Changelog: [v0.7.3...v0.8.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.7.3...v0.8.0)

### Features

* **api:** api update ([e77b9ba](https://github.com/knocklabs/knock-mgmt-node/commit/e77b9bac7ead6bddce5e36ee0276bb789e0749e3))
* **api:** api update ([5c8a82f](https://github.com/knocklabs/knock-mgmt-node/commit/5c8a82fc96f754a5b7e380c8d3de14dcd0571053))

## 0.7.3 (2025-09-29)

Full Changelog: [v0.7.2...v0.7.3](https://github.com/knocklabs/knock-mgmt-node/compare/v0.7.2...v0.7.3)

### Chores

* **internal:** codegen related update ([550a491](https://github.com/knocklabs/knock-mgmt-node/commit/550a4910b43bdf583dffbeced850a14cefb4d9c4))
* **internal:** ignore .eslintcache ([5c5e725](https://github.com/knocklabs/knock-mgmt-node/commit/5c5e72565a77b92050c177959d97ec9e80c3638a))

## 0.7.2 (2025-09-26)

Full Changelog: [v0.7.1...v0.7.2](https://github.com/knocklabs/knock-mgmt-node/compare/v0.7.1...v0.7.2)

### Chores

* **internal:** fix incremental formatting in some cases ([cbb7763](https://github.com/knocklabs/knock-mgmt-node/commit/cbb7763f846cbb6b4aa87f701aca9996b6bba78c))

## 0.7.1 (2025-09-25)

Full Changelog: [v0.7.0...v0.7.1](https://github.com/knocklabs/knock-mgmt-node/compare/v0.7.0...v0.7.1)

### Performance Improvements

* faster formatting ([439906e](https://github.com/knocklabs/knock-mgmt-node/commit/439906eb301c6a49201ba9802365ed8a0a8dde62))


### Chores

* **internal:** improve examples ([01201ff](https://github.com/knocklabs/knock-mgmt-node/commit/01201ff0e0ab19aca82df3dc88143fa2a05a8dd9))
* **internal:** remove deprecated `compilerOptions.baseUrl` from tsconfig.json ([50c62be](https://github.com/knocklabs/knock-mgmt-node/commit/50c62bef312f762d7708a39c09a058c9291dd4a6))

## 0.7.0 (2025-09-22)

Full Changelog: [v0.6.1...v0.7.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.6.1...v0.7.0)

### Features

* **api:** api update ([9d6829f](https://github.com/knocklabs/knock-mgmt-node/commit/9d6829f833c4c6bb6b4299cc171de0e946475f82))

## 0.6.1 (2025-09-19)

Full Changelog: [v0.6.0...v0.6.1](https://github.com/knocklabs/knock-mgmt-node/compare/v0.6.0...v0.6.1)

### Chores

* do not install brew dependencies in ./scripts/bootstrap by default ([1dc97a1](https://github.com/knocklabs/knock-mgmt-node/commit/1dc97a1f4a02977018134dd0de00e04e4f0f4fe5))

## 0.6.0 (2025-09-16)

Full Changelog: [v0.5.0...v0.6.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.5.0...v0.6.0)

### Features

* **api:** api update ([c6d7da9](https://github.com/knocklabs/knock-mgmt-node/commit/c6d7da9c7673eb9c311ae05d312ad4212a8ac9fc))

## 0.5.0 (2025-09-12)

Full Changelog: [v0.4.0...v0.5.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.4.0...v0.5.0)

### Features

* **api:** api update ([ed02f91](https://github.com/knocklabs/knock-mgmt-node/commit/ed02f9199068c69a5349dd25416741993bf01815))


### Bug Fixes

* coerce nullable values to undefined ([d6c572c](https://github.com/knocklabs/knock-mgmt-node/commit/d6c572ce5433bf299c09da713c8b2a3902938da3))


### Chores

* ci build action ([edf65f2](https://github.com/knocklabs/knock-mgmt-node/commit/edf65f2492434112a3205953ce596c1ed1e595a3))

## 0.4.0 (2025-08-30)

Full Changelog: [v0.3.1...v0.4.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.3.1...v0.4.0)

### Features

* **api:** api update ([975394e](https://github.com/knocklabs/knock-mgmt-node/commit/975394e002f5e708ba1964b980626ecee01beaf2))


### Chores

* **client:** qualify global Blob ([b27e983](https://github.com/knocklabs/knock-mgmt-node/commit/b27e983343740f102d3008409a07c8fdbd2c9d16))
* **internal:** update global Error reference ([b349655](https://github.com/knocklabs/knock-mgmt-node/commit/b349655e655582a86588551023f4bc599dc04f0a))
* update CI script ([c6687e5](https://github.com/knocklabs/knock-mgmt-node/commit/c6687e5074753d5321b60a60315a401545962956))

## 0.3.1 (2025-08-21)

Full Changelog: [v0.3.0...v0.3.1](https://github.com/knocklabs/knock-mgmt-node/compare/v0.3.0...v0.3.1)

### Chores

* add package to package.json ([69c3d08](https://github.com/knocklabs/knock-mgmt-node/commit/69c3d0839486447bac78aaf0bed04f549d2611cc))

## 0.3.0 (2025-08-20)

Full Changelog: [v0.2.4...v0.3.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.2.4...v0.3.0)

### Features

* **api:** api update ([7876c12](https://github.com/knocklabs/knock-mgmt-node/commit/7876c125fb3f60ea531985378f1eabcb22035f7f))
* **api:** api update ([dabc831](https://github.com/knocklabs/knock-mgmt-node/commit/dabc8318965cfa13c08b1d6b070e1598094c6922))
* **mcp:** add code execution tool ([9ac0471](https://github.com/knocklabs/knock-mgmt-node/commit/9ac04717ae48af1776f5b5e9cfdf9281728b8043))


### Chores

* **deps:** update dependency @types/node to v20.17.58 ([f0c70d4](https://github.com/knocklabs/knock-mgmt-node/commit/f0c70d44b864bec8468c69e289aeca572af36bb8))
* **internal:** codegen related update ([5d88ec4](https://github.com/knocklabs/knock-mgmt-node/commit/5d88ec4c707947813815bec07a6afb657406a8e3))
* **internal:** formatting change ([5cfef0b](https://github.com/knocklabs/knock-mgmt-node/commit/5cfef0b3ca0645710b04ca01408cae3844b3d574))
* **internal:** move publish config ([2d0559b](https://github.com/knocklabs/knock-mgmt-node/commit/2d0559b6cf1e2d4e60bd6427b052564578da6855))
* **internal:** update comment in script ([ea312f8](https://github.com/knocklabs/knock-mgmt-node/commit/ea312f88d42ff30e8498d1fa62e9ddfbfb8a0cb2))
* update @stainless-api/prism-cli to v5.15.0 ([976e16d](https://github.com/knocklabs/knock-mgmt-node/commit/976e16d29e8acc4a54afcf763f98116142fa25f5))

## 0.2.4 (2025-08-01)

Full Changelog: [v0.2.3...v0.2.4](https://github.com/knocklabs/knock-mgmt-node/compare/v0.2.3...v0.2.4)

### Chores

* **internal:** update examples ([9e8649d](https://github.com/knocklabs/knock-mgmt-node/commit/9e8649de403db23a4e350d6aca432964047bf24e))

## 0.2.3 (2025-07-30)

Full Changelog: [v0.2.2...v0.2.3](https://github.com/knocklabs/knock-mgmt-node/compare/v0.2.2...v0.2.3)

### Chores

* **internal:** remove redundant imports config ([1afd675](https://github.com/knocklabs/knock-mgmt-node/commit/1afd6756c54c968008c989c6a71c178610457b7f))

## 0.2.2 (2025-07-22)

Full Changelog: [v0.2.1...v0.2.2](https://github.com/knocklabs/knock-mgmt-node/compare/v0.2.1...v0.2.2)

## 0.2.1 (2025-07-17)

Full Changelog: [v0.2.0...v0.2.1](https://github.com/knocklabs/knock-mgmt-node/compare/v0.2.0...v0.2.1)

### Chores

* make some internal functions async ([d7cb65a](https://github.com/knocklabs/knock-mgmt-node/commit/d7cb65a98decab073f72cd21b31b57083e898366))
* **ts:** reorder package.json imports ([121c4c8](https://github.com/knocklabs/knock-mgmt-node/commit/121c4c8c75d3fcfea3f60589c320d0920faf4e58))

## 0.2.0 (2025-07-03)

Full Changelog: [v0.1.0...v0.2.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.1.0...v0.2.0)

### Features

* **api:** api update ([cc19538](https://github.com/knocklabs/knock-mgmt-node/commit/cc19538c3cb7a52012f068bcdbeceea983c236f0))
* **api:** api update ([1a7c8d5](https://github.com/knocklabs/knock-mgmt-node/commit/1a7c8d5e03d59f1f581cfd138d195169c20edcbc))
* **api:** latest spec and config ([2c8931a](https://github.com/knocklabs/knock-mgmt-node/commit/2c8931ab5991381c667d4e3c5be3f798a50e7ee1))
* **api:** manual updates ([58bb00f](https://github.com/knocklabs/knock-mgmt-node/commit/58bb00f60d255c633bc3074999543e3e19bc5860))
* **api:** manual updates ([2389bc3](https://github.com/knocklabs/knock-mgmt-node/commit/2389bc38b447c3bb653f4851da819b58b6f5b5d1))
* **client:** add support for endpoint-specific base URLs ([6677528](https://github.com/knocklabs/knock-mgmt-node/commit/66775286f0cd46c16c2f26687279d93dae3dd225))
* **client:** add withOptions helper ([cfcded9](https://github.com/knocklabs/knock-mgmt-node/commit/cfcded9dc06bb9d543bbc80b41b48b2a706a7add))


### Bug Fixes

* **ci:** release-doctor — report correct token name ([36e85a9](https://github.com/knocklabs/knock-mgmt-node/commit/36e85a9c9cddbd980fd0f508aa75e94a818b2295))
* **client:** always overwrite when merging headers ([dc958a7](https://github.com/knocklabs/knock-mgmt-node/commit/dc958a7d205905e79fe5ebde5c39ad9f72297dfc))
* **client:** explicitly copy fetch in withOptions ([b5e2b84](https://github.com/knocklabs/knock-mgmt-node/commit/b5e2b84fa32cdf6f2f788e0fea4dc88f11aab48a))
* **client:** get fetchOptions type more reliably ([00f8be9](https://github.com/knocklabs/knock-mgmt-node/commit/00f8be9f532d529546d45f0b564ae49625081214))
* **client:** rename Partial to avoid Typescript collision ([820767f](https://github.com/knocklabs/knock-mgmt-node/commit/820767fa4428f88ff21e0fef1a48ef3e0286e8e3))
* compat with more runtimes ([d582941](https://github.com/knocklabs/knock-mgmt-node/commit/d58294138d3ad981c674bdd1faefa6244d6c57e5))
* publish script — handle NPM errors correctly ([d6251f6](https://github.com/knocklabs/knock-mgmt-node/commit/d6251f64e7ba98e9db9efc2a68ef351b6a5f838a))


### Chores

* add docs to RequestOptions type ([698a18b](https://github.com/knocklabs/knock-mgmt-node/commit/698a18bdcaf726391a8402ebd39ceb4519a3c185))
* adjust eslint.config.mjs ignore pattern ([b1e0ba0](https://github.com/knocklabs/knock-mgmt-node/commit/b1e0ba06df61401232a8d774ef284c52849f8195))
* avoid type error in certain environments ([eeab32d](https://github.com/knocklabs/knock-mgmt-node/commit/eeab32d78e183131b215f7bb51400c2492c09092))
* **ci:** enable for pull requests ([12a35ea](https://github.com/knocklabs/knock-mgmt-node/commit/12a35ea0d5d4c2aac21336a2b872dd9ff9f3d44e))
* **ci:** only run for pushes and fork pull requests ([695608b](https://github.com/knocklabs/knock-mgmt-node/commit/695608b2fcb850cc23d6a50ebd8c99032bd655d7))
* **client:** drop support for EOL node versions ([fdee065](https://github.com/knocklabs/knock-mgmt-node/commit/fdee0659a32ddec45e533175be91586f4a17ba54))
* **client:** improve path param validation ([6c02f02](https://github.com/knocklabs/knock-mgmt-node/commit/6c02f0219b40a5b592f9fe2e0e358ec114a646dd))
* **client:** refactor imports ([23f4a85](https://github.com/knocklabs/knock-mgmt-node/commit/23f4a8575e48698631164e2ab50c1536b0d3e382))
* **deps:** bump eslint-plugin-prettier ([3c8964a](https://github.com/knocklabs/knock-mgmt-node/commit/3c8964a03bf413d8e69dc214f8805215aad635b5))
* **docs:** grammar improvements ([dc2ef94](https://github.com/knocklabs/knock-mgmt-node/commit/dc2ef94b3ec91aba2fa0a15f78c1531d0911eb82))
* **docs:** use top-level-await in example snippets ([82a46b8](https://github.com/knocklabs/knock-mgmt-node/commit/82a46b8d6da36d26231a0f9b6d88f4a7c11cff35))
* improve publish-npm script --latest tag logic ([14bad1c](https://github.com/knocklabs/knock-mgmt-node/commit/14bad1c2243a12df875712a4f7e1908872ea9abf))
* **internal:** add pure annotations, make base APIResource abstract ([6503208](https://github.com/knocklabs/knock-mgmt-node/commit/650320817b02db4aac5051ef4c495957048d97a5))
* **internal:** codegen related update ([ae6ac20](https://github.com/knocklabs/knock-mgmt-node/commit/ae6ac206a33e386a9bfdf4289897517b53f8ef00))
* **internal:** fix readablestream types in node 20 ([abcf320](https://github.com/knocklabs/knock-mgmt-node/commit/abcf3200a247131c6276ce3b0ff75c957cd2cc16))
* **internal:** share typescript helpers ([7897360](https://github.com/knocklabs/knock-mgmt-node/commit/7897360fcb2f6b69e25aa5e5b2f57d978363d854))
* **internal:** update jest config ([5d5ac29](https://github.com/knocklabs/knock-mgmt-node/commit/5d5ac29560789db864efc2b7d6dd1e7e3e5c9436))
* **package:** remove engines ([27c8560](https://github.com/knocklabs/knock-mgmt-node/commit/27c8560300188499e487185d9b578d70ff5ad3df))
* **readme:** update badges ([1b6d6a8](https://github.com/knocklabs/knock-mgmt-node/commit/1b6d6a82b98312ac7310da46b3cd63c956713513))
* **readme:** use better example snippet for undocumented params ([ebb1cca](https://github.com/knocklabs/knock-mgmt-node/commit/ebb1cca365968470bb3d9acd9fc201ccf44bf23f))


### Documentation

* add examples to tsdocs ([b283a5f](https://github.com/knocklabs/knock-mgmt-node/commit/b283a5fa068bdbc1821fa2de5094b3ac151763f9))


### Refactors

* **types:** replace Record with mapped types ([4ff998f](https://github.com/knocklabs/knock-mgmt-node/commit/4ff998f05e523c02a400496416984ed1bef0020f))

## 0.1.0 (2025-05-01)

Full Changelog: [v0.1.0-rc.2...v0.1.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.1.0-rc.2...v0.1.0)

### Chores

* configure new SDK language ([3d7f4c3](https://github.com/knocklabs/knock-mgmt-node/commit/3d7f4c308d137c9be5a4c08c26584e3b6d76955f))
* **internal:** refactor utils ([80a60d8](https://github.com/knocklabs/knock-mgmt-node/commit/80a60d85153c1fed8e995b3e9488766214a8a1b5))
* update SDK settings ([d2efc1e](https://github.com/knocklabs/knock-mgmt-node/commit/d2efc1eb5abe156c72d963e0db4f98b7f0cc4952))


### Documentation

* **readme:** fix typo ([028631b](https://github.com/knocklabs/knock-mgmt-node/commit/028631bd09527a4415f5cf5040fa4caaebfedaaf))

## 0.1.0-rc.2 (2025-04-24)

Full Changelog: [v0.1.0-rc.1...v0.1.0-rc.2](https://github.com/knocklabs/knock-mgmt-node/compare/v0.1.0-rc.1...v0.1.0-rc.2)

### Features

* **api:** api update ([#15](https://github.com/knocklabs/knock-mgmt-node/issues/15)) ([0e479f2](https://github.com/knocklabs/knock-mgmt-node/commit/0e479f230e536365057e5694335209f6f3bba9bb))
* **api:** api update ([#19](https://github.com/knocklabs/knock-mgmt-node/issues/19)) ([b2544d8](https://github.com/knocklabs/knock-mgmt-node/commit/b2544d8b3f3802d1dd915bd34bf3d22e139a1579))
* **api:** api update ([#21](https://github.com/knocklabs/knock-mgmt-node/issues/21)) ([c31ebf0](https://github.com/knocklabs/knock-mgmt-node/commit/c31ebf0831bfe3f738a03d6275d95a74b9039335))


### Bug Fixes

* **api:** improve type resolution when importing as a package ([#17](https://github.com/knocklabs/knock-mgmt-node/issues/17)) ([cddd238](https://github.com/knocklabs/knock-mgmt-node/commit/cddd23869dfdb4711b6aa629301788bd93335624))
* **client:** send all configured auth headers ([#20](https://github.com/knocklabs/knock-mgmt-node/issues/20)) ([9f9f76a](https://github.com/knocklabs/knock-mgmt-node/commit/9f9f76a3877fda208abaf78ea3b54711ea20f567))
* **internal:** fix file uploads in node 18 jest ([3a6efc7](https://github.com/knocklabs/knock-mgmt-node/commit/3a6efc77e9c4facaa250d8e3e1afd70c5f3b206e))
* **mcp:** remove unused tools.ts ([#18](https://github.com/knocklabs/knock-mgmt-node/issues/18)) ([3f25e02](https://github.com/knocklabs/knock-mgmt-node/commit/3f25e0291ff1ffc9ce04c829639755f81301a7ee))


### Chores

* **ci:** add timeout thresholds for CI jobs ([802e621](https://github.com/knocklabs/knock-mgmt-node/commit/802e621b8f1947626ae88cc1d6ffcd9cb4071445))
* **ci:** only use depot for staging repos ([c8bac5e](https://github.com/knocklabs/knock-mgmt-node/commit/c8bac5ef14589b62f4867bdc583dee1192a14753))
* **client:** minor internal fixes ([b2d3402](https://github.com/knocklabs/knock-mgmt-node/commit/b2d340253991c5f2643b2780fc2d897a16ec0dd8))
* **internal:** codegen related update ([d8a00f3](https://github.com/knocklabs/knock-mgmt-node/commit/d8a00f368ebd0c296b640904b80857bbd46ce4a8))
* **internal:** improve node 18 shims ([5681aa0](https://github.com/knocklabs/knock-mgmt-node/commit/5681aa0c7a7ca3a79df65f019cf922d1b8e92398))
* **internal:** reduce CI branch coverage ([2b402bd](https://github.com/knocklabs/knock-mgmt-node/commit/2b402bd2be03525a7f7f12df15a4c1448b22cb9f))
* **internal:** upload builds and expand CI branch coverage ([7ed51bd](https://github.com/knocklabs/knock-mgmt-node/commit/7ed51bdeda54b8eea516f261c2533ded55d8a133))
* **perf:** faster base64 decoding ([3ade51a](https://github.com/knocklabs/knock-mgmt-node/commit/3ade51a92d62027c093325b5a98b77c18d65d46d))

## 0.1.0-rc.1 (2025-04-03)

Full Changelog: [v0.1.0-rc.0...v0.1.0-rc.1](https://github.com/knocklabs/knock-mgmt-node/compare/v0.1.0-rc.0...v0.1.0-rc.1)

### Features

* **api:** api update ([#11](https://github.com/knocklabs/knock-mgmt-node/issues/11)) ([d38b2bf](https://github.com/knocklabs/knock-mgmt-node/commit/d38b2bfe5693f9c9168aff784f17676390acedf4))
* **api:** update via SDK Studio ([#5](https://github.com/knocklabs/knock-mgmt-node/issues/5)) ([d10b22f](https://github.com/knocklabs/knock-mgmt-node/commit/d10b22f00eabc416fc0b73e1bd6962d021287da1))


### Bug Fixes

* **client:** send `X-Stainless-Timeout` in seconds ([#12](https://github.com/knocklabs/knock-mgmt-node/issues/12)) ([c8ef7b3](https://github.com/knocklabs/knock-mgmt-node/commit/c8ef7b35d636deb4f030c17c7b520dc0da90a55f))


### Chores

* **client:** move misc public files to new `core/` directory, deprecate old paths ([#10](https://github.com/knocklabs/knock-mgmt-node/issues/10)) ([256733e](https://github.com/knocklabs/knock-mgmt-node/commit/256733e75320659cfec94abc0fde4773552f3db2))
* **exports:** cleaner resource index imports ([#8](https://github.com/knocklabs/knock-mgmt-node/issues/8)) ([436ca01](https://github.com/knocklabs/knock-mgmt-node/commit/436ca015d2dbf518c3a9580ddd0738d15ea53d99))
* **exports:** stop using path fallbacks ([#9](https://github.com/knocklabs/knock-mgmt-node/issues/9)) ([aa8d864](https://github.com/knocklabs/knock-mgmt-node/commit/aa8d864f7b599c4db61e645c09628dfdf970478c))
* **internal:** add aliases for Record and Array ([#13](https://github.com/knocklabs/knock-mgmt-node/issues/13)) ([18783d2](https://github.com/knocklabs/knock-mgmt-node/commit/18783d2ebeb078e1f8a8bbc4688ff90f07b85a8a))
* **internal:** minor client file refactoring ([#7](https://github.com/knocklabs/knock-mgmt-node/issues/7)) ([2310b01](https://github.com/knocklabs/knock-mgmt-node/commit/2310b01619160883af8457bbad15a494a9dbe908))

## 0.1.0-rc.0 (2025-03-18)

Full Changelog: [v0.0.1-alpha.0...v0.1.0-rc.0](https://github.com/knocklabs/knock-mgmt-node/compare/v0.0.1-alpha.0...v0.1.0-rc.0)

### Features

* **api:** update via SDK Studio ([d1410fb](https://github.com/knocklabs/knock-mgmt-node/commit/d1410fbfde6e0f0989dbd292ba7f19477e139b73))
* **api:** update via SDK Studio ([79d089f](https://github.com/knocklabs/knock-mgmt-node/commit/79d089f605781f6295e89f285fbfa48f682f1e7d))
* **api:** update via SDK Studio ([d230540](https://github.com/knocklabs/knock-mgmt-node/commit/d2305407775716ee6d23b9b01ea06dbbc768dae1))
* **api:** update via SDK Studio ([c5b0cec](https://github.com/knocklabs/knock-mgmt-node/commit/c5b0cec2b59c1aad1cf1c1212d90e910b6638922))
* **api:** update via SDK Studio ([135a4d5](https://github.com/knocklabs/knock-mgmt-node/commit/135a4d5ca54846efcbae43f733685203b0dc2bcd))
* **api:** update via SDK Studio ([8731d38](https://github.com/knocklabs/knock-mgmt-node/commit/8731d38e820cf684b0da0e5f8a0eef54c5cf0e1a))


### Chores

* go live ([#1](https://github.com/knocklabs/knock-mgmt-node/issues/1)) ([8a7e8cb](https://github.com/knocklabs/knock-mgmt-node/commit/8a7e8cbf191806247998040ef3252ef7a11a4ba3))
* update SDK settings ([#3](https://github.com/knocklabs/knock-mgmt-node/issues/3)) ([d3cf5d0](https://github.com/knocklabs/knock-mgmt-node/commit/d3cf5d05fa80d56d25191eec1e409119922163d1))
