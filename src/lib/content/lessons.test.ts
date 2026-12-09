import { createHash } from "node:crypto"
import annotationsChapter from "@content/annotations/index.ts"
import argumentsChapter from "@content/arguments/index.ts"
import arrayListChapter from "@content/array-list/index.ts"
import arraysChapter from "@content/arrays/index.ts"
import arraysIiChapter from "@content/arrays-ii/index.ts"
import booleansChapter from "@content/booleans/index.ts"
import boxedPrimitivesChapter from "@content/boxed-primitives/index.ts"
import branchingChapter from "@content/branching/index.ts"
import charactersChapter from "@content/characters/index.ts"
import classExtensionChapter from "@content/class-extension/index.ts"
import classesChapter from "@content/classes/index.ts"
import codeIsReadChapter from "@content/code-is-read/index.ts"
import collectionsChapter from "@content/collections/index.ts"
import collectionsIiChapter from "@content/collections-ii/index.ts"
import collectionsIiiChapter from "@content/collections-iii/index.ts"
import commandLineArgumentsChapter from "@content/command-line-arguments/index.ts"
import compilationChapter from "@content/compilation/index.ts"
import constructorsChapter from "@content/constructors/index.ts"
import documentationChapter from "@content/documentation/index.ts"
import dsaGraphsChapter from "@content/dsa-graphs/index.ts"
import dsaPatternsChapter from "@content/dsa-patterns/index.ts"
import dsaPitfallsChapter from "@content/dsa-pitfalls/index.ts"
import dsaSearchChapter from "@content/dsa-search/index.ts"
import dsaToolkitChapter from "@content/dsa-toolkit/index.ts"
import dynamicProgrammingChapter from "@content/dynamic-programming/index.ts"
import encapsulationChapter from "@content/encapsulation/index.ts"
import enumsChapter from "@content/enums/index.ts"
import exceptionsChapter from "@content/exceptions/index.ts"
import exceptionsIiChapter from "@content/exceptions-ii/index.ts"
import filesChapter from "@content/files/index.ts"
import firstStepsChapter from "@content/first-steps/index.ts"
import floatingPointChapter from "@content/floating-point/index.ts"
import genericsChapter from "@content/generics/index.ts"
import globalFieldsChapter from "@content/global-fields/index.ts"
import growableArraysChapter from "@content/growable-arrays/index.ts"
import hashMapChapter from "@content/hash-map/index.ts"
import hyrumsLawChapter from "@content/hyrums-law/index.ts"
import innerClassesChapter from "@content/inner-classes/index.ts"
import instanceMethodsChapter from "@content/instance-methods/index.ts"
import integersChapter from "@content/integers/index.ts"
import integersIiChapter from "@content/integers-ii/index.ts"
import interfacesChapter from "@content/interfaces/index.ts"
import interfacesIiChapter from "@content/interfaces-ii/index.ts"
import introChapter from "@content/intro/index.ts"
import java27PreviewsChapter from "@content/java-27-previews/index.ts"
import justChapter from "@content/just/index.ts"
import lambdasChapter from "@content/lambdas/index.ts"
import loopsChapter from "@content/loops/index.ts"
import loopsIiChapter from "@content/loops-ii/index.ts"
import loopsIiiChapter from "@content/loops-iii/index.ts"
import methodsChapter from "@content/methods/index.ts"
import modulesChapter from "@content/modules/index.ts"
import multiDimensionalArraysChapter from "@content/multi-dimensional-arrays/index.ts"
import multiFileProgramsChapter from "@content/multi-file-programs/index.ts"
import nicheNumericsChapter from "@content/niche-numerics/index.ts"
import nullChapter from "@content/null/index.ts"
import objectChapter from "@content/object/index.ts"
import packagesChapter from "@content/packages/index.ts"
import packagingChapter from "@content/packaging/index.ts"
import patternMatchingChapter from "@content/pattern-matching/index.ts"
import projectAsciiArtChapter from "@content/project-ascii-art/index.ts"
import projectCalorieTrackerChapter from "@content/project-calorie-tracker/index.ts"
import projectDataVisualizationChapter from "@content/project-data-visualization/index.ts"
import projectMusicMakerChapter from "@content/project-music-maker/index.ts"
import projectPointOfSaleChapter from "@content/project-point-of-sale/index.ts"
import projectTicTacToeChapter from "@content/project-tic-tac-toe/index.ts"
import recordsChapter from "@content/records/index.ts"
import recursionChapter from "@content/recursion/index.ts"
import reflectionChapter from "@content/reflection/index.ts"
import returnValuesChapter from "@content/return-values/index.ts"
import sequencedCollectionsChapter from "@content/sequenced-collections/index.ts"
import setupChapter from "@content/setup/index.ts"
import standardInputChapter from "@content/standard-input/index.ts"
import standardInputIiChapter from "@content/standard-input-ii/index.ts"
import staticFieldsChapter from "@content/static-fields/index.ts"
import staticMethodsChapter from "@content/static-methods/index.ts"
import streamsChapter from "@content/streams/index.ts"
import stringsChapter from "@content/strings/index.ts"
import stringsIiChapter from "@content/strings-ii/index.ts"
import switchChapter from "@content/switch/index.ts"
import switchIiChapter from "@content/switch-ii/index.ts"
import switchIiiChapter from "@content/switch-iii/index.ts"
import timeChapter from "@content/time/index.ts"
import variablesChapter from "@content/variables/index.ts"
import virtualThreadsChapter from "@content/virtual-threads/index.ts"
import visibilityChapter from "@content/visibility/index.ts"
import whatNowChapter from "@content/what-now/index.ts"
import { describe, expect, it } from "vitest"
import { compileSlideshow } from "@/lib/animated-code/animation"
import { expandFrame, type Frame } from "@/lib/animated-code/slideshow"
import { compileSectionsWithGroups } from "./compile"

/**
 * Every lesson's code animation, frame by frame, exactly as the player receives it.
 * Update a hash only for an intended visual change, and say which lesson and step changed.
 */
const expected: Record<string, string> = {
	"annotations/structured-comments": "385c32850e0e3122",
	"annotations/declare-and-use": "9f1a75bc6102bb8c",
	"annotations/elements": "f249a69a5aed64ac",
	"annotations/defaults": "b603e9657f292734",
	"annotations/target-and-retention": "78a0c374c4586885",
	"annotations/reading-annotations": "23f7712e1596a954",
	"arguments/declaring-arguments": "79fab72508ed3e6f",
	"arguments/calling-with-arguments": "af8570af83e6f4ca",
	"arguments/reassigning-arguments": "939db91de67dd300",
	"arguments/argument-aliasing": "82991fa68cfc33a4",
	"arguments/overloading": "54ea1235192f77f5",
	"arguments/argument-types-required": "b78da05b5423699d",
	"array-list/growable-list": "e475df2b95b3b4b6",
	"array-list/add-and-size": "a4f9d865011b4f5e",
	"array-list/get-and-set": "bc25791789cae062",
	"array-list/loop-over-items": "b0b1ad1a46e23c31",
	"array-list/remove-an-item": "de91a5fc1942b5c2",
	"array-list/integer-lists": "3ba4eaa813a35a3f",
	"arrays/array-initializers": "049e3045fcc59753",
	"arrays/access-and-set": "cd5588125b812fff",
	"arrays/aliasing": "580722c109614940",
	"arrays/printing-arrays": "827e1e53dcc7a055",
	"arrays/new-arrays": "c36cfd36c7d1d984",
	"arrays-ii/arrays-sized-by-need": "ab72cf6cd5ca6258",
	"arrays-ii/array-default-values": "77fd03c104190ba9",
	"arrays-ii/populating-arrays": "64b6dc9bf0333111",
	"booleans/true-and-false": "83c50ad775a7fb8d",
	"booleans/not": "ecec84ded35dcbb3",
	"booleans/and": "c9f44890d320ebff",
	"booleans/or": "48f5989409000435",
	"booleans/operator-precedence": "23c3d8f3da239598",
	"boxed-primitives/why-boxed-primitives": "8aeccab3dfc94519",
	"boxed-primitives/the-boxed-types": "fd46010c30b2992c",
	"boxed-primitives/boxing-and-unboxing": "2253475955390fbe",
	"boxed-primitives/arrays-of-boxed-primitives": "4b6db721e84c1850",
	"branching/if": "6eb5cc6fb3586211",
	"branching/else": "0bcfa3678f21a315",
	"branching/else-if": "0eecf9c1478535cd",
	"branching/scoped-variables": "d37fa6d1b4f64557",
	"branching/conditional-operator": "0e0c6677986a95ac",
	"branching/boolean-expressions": "c742067ce837a7ca",
	"characters/char": "96ea0713095c4e48",
	"characters/escape-sequences": "6f68e17832e21f0f",
	"characters/chars-are-numbers": "eb0706beb7449809",
	"class-extension/extend-a-class": "c13b3fff0e2de28a",
	"class-extension/inheritance-and-override": "aba265bcacf890e5",
	"class-extension/final-and-protected": "5ead3fd38f7ee5c9",
	"class-extension/abstract-classes": "2af1169401d6d0f9",
	"class-extension/compared-to-interfaces": "298f9a7edeb4f8f1",
	"class-extension/breaking-encapsulation": "f4580a469836469c",
	"class-extension/final-classes": "6e5f240e2282b4cb",
	"classes/class-declaration": "d90cfff340cf1bb3",
	"classes/fields-and-instances": "9b636fa1ba7ba34b",
	"classes/field-defaults": "ce58f1824f2662ee",
	"classes/multiple-instances-and-aliasing": "f5455c9b93690806",
	"classes/return-multiple-values": "ca33f4c936784a38",
	"code-is-read/meaning": "2bb4b63f0ea3f2f2",
	"code-is-read/implications": "4c13574b074d796e",
	"code-is-read/information-density": "6251de906df9b769",
	"code-is-read/audience": "649aa853340a642e",
	"code-is-read/practice": "dcc4c35a1957de07",
	"collections/list": "bd6e6777c9817ca8",
	"collections/map": "766167352a8a623e",
	"collections/set": "62288b64b8c1f702",
	"collections/arrays-as-lists": "ec884bbcad335018",
	"collections/factories": "c5521d980781e2bd",
	"collections/specificity": "05adcc33132bd4b2",
	"command-line-arguments/what-are-arguments": "594d131beec87943",
	"command-line-arguments/accessing-arguments": "acf6ef9c592e9d77",
	"command-line-arguments/argument-conventions": "8733f8846efe40ce",
	"compilation/javac": "ae92919d9ce6908c",
	"compilation/class-files": "c5328dd727054305",
	"compilation/compile-multiple-files": "9b928b6392ae573f",
	"compilation/clean-and-debug-info": "4cd265c1315a785e",
	"compilation/running-compiled-code": "d2bb9bb40d1248a1",
	"constructors/declaration": "b21fed53ed780d75",
	"constructors/the-default-constructor": "605308871af457ea",
	"constructors/arguments": "fba23381bd666a4c",
	"constructors/final-fields": "9fe11e647c4910a2",
	"constructors/invariants": "60ed95fa0f4434ec",
	"constructors/overloads": "6665fedef706cef7",
	"constructors/delegation": "8aa3d32eba972a74",
	"documentation/documentation-comments": "b313461c79569c14",
	"documentation/markdown-format": "10adea11f37b237b",
	"documentation/tags": "f4e7f13ef48c2031",
	"documentation/javadoc": "2916ffbe7a49adcc",
	"encapsulation/implementation-details": "f190bc8b9519ee6a",
	"encapsulation/implicit-interfaces": "e8f0f8f0efb8e938",
	"encapsulation/methods": "d3e326cac20fe8bb",
	"encapsulation/classes": "8c2b2934ab5528ee",
	"encapsulation/abstraction-and-coupling": "97c239973ddd7d07",
	"encapsulation/leaky-abstractions": "725fdcc3b3dab4df",
	"encapsulation/information-hiding": "b4191ad495382a59",
	"enums/enum-declaration": "f50e05fc686ab94f",
	"enums/using-enums": "7ce463585e7aa43a",
	"enums/enum-equality": "fcf8b840a551c3be",
	"enums/enums-and-booleans": "802e484fce941a9a",
	"exceptions/what-is-an-exception": "ea040ded8a2e8ea8",
	"exceptions/throw": "d25d71247aad8eaa",
	"exceptions/stack-traces": "18a5169182931f63",
	"exceptions/try-catch": "ef9660eccd02f6f0",
	"exceptions-ii/checked-exceptions": "fdbc20cb4a3958d6",
	"exceptions-ii/unchecked-exceptions": "e8d199a3f6eceadb",
	"exceptions-ii/throws": "718d6c5c1767fab7",
	"exceptions-ii/propagating-exceptions": "a71565e187024a69",
	"exceptions-ii/rethrowing-exceptions": "8b743ac58402317c",
	"files/paths": "9066adf0e0e7dbcd",
	"files/ioexception": "440e89b03a0d4685",
	"files/write-to-a-file": "c44f919f416d6b07",
	"files/read-from-a-file": "93cc4fd01eafd0ca",
	"files/create-a-folder": "1965dfd916460c97",
	"first-steps/hello-world": "0c8a49eb907809e6",
	"first-steps/print-and-println": "82b4ed921a399cd6",
	"first-steps/comments": "c9b2b1f7ee3b059d",
	"first-steps/semicolons": "7260625a65348a08",
	"first-steps/formatting": "817ec2608c261ba7",
	"floating-point/double": "dbe5696dc955b262",
	"floating-point/accuracy": "671dbf86f8ae0c88",
	"floating-point/nan-and-infinity": "71d9ef5e847f92df",
	"floating-point/square-root": "22cb8889200510b2",
	"floating-point/conversions": "279a7ce6a483dd8e",
	"generics/type-variables": "1b19868599f579ff",
	"generics/naming-and-instantiation": "16f940db8a024cf3",
	"generics/type-inference": "5d9c3db273699d90",
	"generics/generics-soundness": "55a582a9d96dcda2",
	"generics/raw-types": "3a42dbc183969549",
	"global-fields/global-fields": "ae738fec12495da6",
	"global-fields/defaults-final-and-types": "d73101b98c7823bd",
	"global-fields/field-access": "5324cb63dd7b512c",
	"growable-arrays/growable-concept": "cc95b4eed6633107",
	"growable-arrays/simple-implementation": "e9a673a6902978cf",
	"growable-arrays/growable-usage": "8c453e1f86ed17d4",
	"growable-arrays/performance-problems": "0314238e57e962dc",
	"growable-arrays/over-allocating": "ca7bd9d37b56dcaa",
	"hash-map/why-hash-maps": "60cec49f42190ed2",
	"hash-map/put-and-get": "727dd7f5b0773944",
	"hash-map/hash-functions": "a11f7deb4302f42f",
	"hash-map/identity": "bb45abd0dacdd367",
	"hash-map/appropriate-keys": "4e5110db62a72ed5",
	"hyrums-law/the-law": "e4f8f50bd5fab10d",
	"hyrums-law/authority-and-validity": "3227b34db2b12dbb",
	"hyrums-law/emergent-properties": "8ecd60ed6cb56aa2",
	"hyrums-law/importance": "ce3c08b535cc84c6",
	"inner-classes/inner-declaration-and-type": "50a372b82cae8afd",
	"inner-classes/inner-instances": "06378b345498ab37",
	"inner-classes/inner-scope": "2af26cba8dbf6e25",
	"inner-classes/anonymous-main-class": "d27d258bfe555982",
	"inner-classes/static-and-private-inner": "7a8040189a428a42",
	"instance-methods/declaring-and-calling": "54e7a8931089c121",
	"instance-methods/using-fields": "402de08e9ea218c4",
	"instance-methods/derived-values": "1bb0d8d41133525b",
	"instance-methods/calling-other-methods": "c8d4ef2cd72d87fd",
	"instance-methods/this": "619836de7d9b295f",
	"integers/int": "414db99d62038718",
	"integers/arithmetic": "98c144a94917b6eb",
	"integers/division": "95e48b3623663f1e",
	"integers/going-in-circles": "22f95d60dd392c0e",
	"integers/comparison": "176b46abd8ee4a13",
	"integers/shorthands": "5f9ecae745681f69",
	"integers/limits": "186692c6291bff98",
	"integers-ii/integer-from-string": "13670d943109ec07",
	"integers-ii/integer-to-string": "7257e912ceead708",
	"integers-ii/base-16-literals": "92474215b08f7669",
	"integers-ii/base-16-strings": "86c08e7292f44303",
	"integers-ii/underscores-in-literals": "6a4ef6c556c94290",
	"interfaces/interface-declaration": "24a555b1fec8119c",
	"interfaces/implementing-an-interface": "d7d789275bd19171",
	"interfaces/override-and-naming": "dd17f8eda476f313",
	"interfaces/interface-subtypes": "77b53f88b2a447d7",
	"interfaces/multiple-implementations": "6fb076083e204e8f",
	"interfaces-ii/default-methods": "577244eaf4003624",
	"interfaces-ii/overriding-defaults": "07b775ffd2fd2a5d",
	"interfaces-ii/interface-extension": "e7d4a344cd39543c",
	"interfaces-ii/static-methods": "2c06f6172f00beb6",
	"interfaces-ii/static-fields": "2743b19b2bb49124",
	"intro/welcome": "44136fa355b3678a",
	"intro/welcome-controls": "44136fa355b3678a",
	"intro/welcome-settings": "44136fa355b3678a",
	"intro/about-the-book": "8116f00d84dcf8c7",
	"java-27-previews/release-cadence": "6d411e775e0a290e",
	"java-27-previews/preview-features": "903de2f0092c7374",
	"java-27-previews/primitive-patterns": "1c6bf42f5f6debbe",
	"java-27-previews/lazy-constants": "8593acbfbf4854f9",
	"java-27-previews/structured-concurrency": "805726ef36f78d94",
	"just/why-just": "d42112a4a9056534",
	"just/recipes": "4ff0492ececd0e05",
	"just/dependencies": "38ca58501ceb9d11",
	"just/documenting-recipes": "51b77cf9b18ed3e6",
	"lambdas/functional-interfaces": "a5aec72d235e37c6",
	"lambdas/lambda-expressions": "206eaa4368f53b8f",
	"lambdas/arguments-and-return": "2538f808e73aeee2",
	"lambdas/built-in-functional-interfaces": "c5e36f9e7068eab5",
	"lambdas/method-references": "043565c2a3ecd0c8",
	"lambdas/inference": "7f488ddd9d04b675",
	"lambdas/checked-exceptions": "c0b3f935efab05e7",
	"loops/while": "98210a5088202e30",
	"loops/endless-loops-and-break": "83140eec89169df0",
	"loops/continue": "9d0afa1e908dfc76",
	"loops/do-while": "a4589a10e323aa0e",
	"loops/nested-loops-and-labels": "db143f24fbca46c0",
	"loops/iteration": "84179b05f2ebabf6",
	"loops-ii/for-loops": "642a5f4d4eb016da",
	"loops-ii/for-over-arrays": "481a09e04a744cac",
	"loops-ii/drawing-triangles": "2113069e99715d7c",
	"loops-ii/for-loop-details": "574545a9a7ce7f08",
	"loops-iii/for-each-loops": "013570e5293f7aa2",
	"loops-iii/arrays-and-var": "34c9b110f35c3d64",
	"loops-iii/iterable-and-iterator": "3732078e286e9f4c",
	"loops-iii/arraylist-and-strings": "ee602aa45f104115",
	"loops-iii/concurrent-modifications": "dbcabffc7a502561",
	"methods/why-methods": "1d188d027fc3042b",
	"methods/method-declaration": "a24c024fd2fa7c1a",
	"methods/method-invocation": "9fadf3d5412d41f4",
	"methods/method-scope": "b65e075a25729762",
	"methods/main-is-a-method": "f47309186bf46a27",
	"modules/module-declaration": "4f7da0f0c5a96101",
	"modules/exports": "e8a748bdbec9a95a",
	"modules/requires": "2f85b5409572ff60",
	"modules/module-imports": "ed1f6fcd0716c410",
	"modules/the-unnamed-module": "e5048e25d310d36a",
	"modules/multi-module-layout": "bf53519ec135fc08",
	"multi-dimensional-arrays/grid-declaration": "ac63aceed24dda45",
	"multi-dimensional-arrays/grid-access": "2a4e0aab48f2ca7b",
	"multi-dimensional-arrays/grid-with-size": "c7d29f81b376a4b2",
	"multi-dimensional-arrays/grid-populate": "76a8008c77f4bef0",
	"multi-dimensional-arrays/ragged-arrays": "f867aae0b198d3e7",
	"multi-file-programs/the-src-folder-and-main": "4e388f14f838f1ac",
	"multi-file-programs/a-second-file": "eabdabf78bc0a7f3",
	"multi-file-programs/file-names": "e39b4eb6504fe937",
	"multi-file-programs/the-anonymous-main-class": "6112797b46ccf3e8",
	"multi-file-programs/global-fields-revisited": "fd5b2f9b05c7a513",
	"niche-numerics/byte": "dcf6e9d3a26239ef",
	"niche-numerics/short": "54c18ef6a256c31c",
	"niche-numerics/long": "1a84f4b4c35ec54c",
	"niche-numerics/unsigned": "6c1a61dea9de0e07",
	"niche-numerics/float": "1dbb6d32528bbfa1",
	"null/what-is-null": "3f5302e6200b6899",
	"null/null-absent-or-unknown": "d7ddbe45984ef4c8",
	"null/checking-for-null": "71c0dd3aed9780f8",
	"null/null-pointer-exception": "438f0c9431af1fe4",
	"object/everything-is-an-object": "d92afec4028fbef2",
	"object/instanceof": "00000a9de59c8668",
	"object/override-tostring": "8390a8b6825718be",
	"object/override-annotation": "d91fb37007793d90",
	"object/equals-and-hashcode": "97310a09ebb7eb87",
	"object/override-equals-and-hashcode": "ba51b1ba5291ba60",
	"packages/package-declaration": "ceddf5db93a8ddbc",
	"packages/package-visibility": "686860f8037539a0",
	"packages/package-imports": "42c23e7a78c73234",
	"packages/default-package": "8e5acc4efdef4ef4",
	"packages/public-and-package-private": "85b9d82dba98d35d",
	"packages/subpackages-and-naming": "82aa1e66430413ee",
	"packaging/jar": "1f1a681a18faa822",
	"packaging/change-directory": "7cafc021e019e968",
	"packaging/jars-on-the-module-path": "be115ef2c0a92d0c",
	"packaging/main-class": "656af9273c3a5346",
	"packaging/libraries": "759bf56d628acde9",
	"pattern-matching/instanceof-patterns": "d39b8a60e1a71e12",
	"pattern-matching/switch-type-patterns": "d93fc06756df821f",
	"pattern-matching/record-patterns": "09118f5e5c48cb8d",
	"pattern-matching/sealed-and-exhaustive": "1ce8814b54559196",
	"pattern-matching/unnamed-variables": "b0627ee5a6de516c",
	"project-ascii-art/about-ascii-art": "bee30d30615fa9f2",
	"project-ascii-art/christmas-tree": "81cf894dd90dacc9",
	"project-calorie-tracker/about-projects": "6308ad1b7827431f",
	"project-calorie-tracker/calorie-tracker": "366195e3a86f879a",
	"project-data-visualization/data-viz-problem": "42798482ab37675e",
	"project-data-visualization/data-viz-goal": "f793c49508a5736d",
	"project-music-maker/music-maker": "9ed34b2697e1d19e",
	"project-music-maker/music-maker-start": "7e0f7d03ab0238dd",
	"project-point-of-sale/point-of-sale": "22c0c6716bb9432d",
	"project-point-of-sale/building-it-out": "7902dca0d992d732",
	"project-tic-tac-toe/tic-tac-toe": "fbccbc330198e3ac",
	"project-tic-tac-toe/extensions": "50f8986cc188ca0d",
	"records/record-declaration": "6bc138e8b85ff1ef",
	"records/component-accessors": "833cbc663fe6781c",
	"records/record-printing-and-equality": "284ecdb797750cc9",
	"records/return-multiple-values": "c2f705da78201bd1",
	"recursion/calling-yourself": "05bf04e8225e39ff",
	"recursion/base-case": "7518a62552e0caf6",
	"recursion/delegation": "7f65339d2483527e",
	"recursion/recursion-and-loops": "5eb308edddecc5b1",
	"recursion/accumulators": "899583da61a190f0",
	"recursion/recurse-over-strings-and-arrays": "c1fab192a925fadd",
	"reflection/class-objects": "75ce302ec7bf8c30",
	"reflection/fields": "767f6d8fbd92aee9",
	"reflection/read-and-write": "8d1a43bb6f13fc8a",
	"reflection/methods": "327082235191c7ee",
	"reflection/invoke": "79e289938263020f",
	"reflection/constructors": "94fe2f51f2899f1b",
	"return-values/returning-a-value": "9555c5dd1cbe4085",
	"return-values/return-exits-early": "3836aba60468b97a",
	"return-values/exhaustive-returns": "789c6771c70f927d",
	"return-values/void-and-bare-return": "27a9fae738082bb1",
	"return-values/return-conversion": "78e8ca71a71b1eb8",
	"return-values/unreachable-statements": "d36ddb746a40b951",
	"sequenced-collections/first-and-last": "983f8685bb5d67eb",
	"sequenced-collections/ends-and-reversed": "4790c4cb23219a0c",
	"sequenced-collections/sequenced-maps": "4e2c917e7edc714e",
	"sequenced-collections/gatherers": "9206443b3019a744",
	"sequenced-collections/more-gatherers": "8f7bff619bf36cd6",
	"setup/install-java": "4fdf31c3b23c8ac7",
	"setup/the-terminal": "6ca8ab6b9a708a67",
	"setup/run-java-programs": "d5c8a0874812c76b",
	"standard-input/prompting": "a3b9ce99553ccc21",
	"standard-input/reading-numbers": "32626b67454ae847",
	"standard-input-ii/reprompting": "3c903bd810a40cc8",
	"standard-input-ii/reprompting-with-try-catch": "ab9196339864845e",
	"standard-input-ii/enum-input": "8284dc86bf84b0b9",
	"standard-input-ii/leniency": "474335b41b3b2a6f",
	"standard-input-ii/aggregating-data": "bf76c95fe7f35281",
	"static-fields/declaration-and-usage": "f103a3dc3d31d06e",
	"static-fields/initialization": "2a386c38548ece5f",
	"static-fields/constants-and-naming": "5383701a563df83d",
	"static-fields/controversy": "387ca3d269dca6bf",
	"static-methods/declaration-and-usage": "beb372e9cd882c48",
	"static-methods/scope": "d14dd971ec22fa94",
	"static-methods/math": "0a3eef9dd7e7f6ae",
	"static-methods/factories": "1b00aba6b10c4ba4",
	"streams/why-streams": "10f5ab8ed87c12e2",
	"streams/creating-streams": "1f0c30cc5f37b2c9",
	"streams/map": "e4b4d9719b9565a3",
	"streams/filter": "2bbc7fc78c958a5e",
	"streams/terminal-operations": "f7ebc1e5a5cbcd4c",
	"streams/collectors": "7270693f47398b64",
	"streams/purpose-of-streams": "6c9faeeee2940141",
	"strings/string-literals": "b4c3a092835d9997",
	"strings/string-escapes": "562ddd5ba5e05dff",
	"strings/concatenation": "1540b2d1055b3101",
	"strings/string-equality": "6924248c886b041e",
	"strings/length-and-charat": "49319318c1dfaa0e",
	"strings-ii/changing-case": "0e354adc3ded8999",
	"strings-ii/equals-ignore-case": "2aa90b8018c79709",
	"strings-ii/empty-and-blank": "5cb5a2d5a2defbab",
	"strings-ii/strip": "46b257c35a198c96",
	"switch/case-and-default": "13f8a4b0a02f067d",
	"switch/ints-and-omitted-default": "519760eae1c415d5",
	"switch/enums-and-combining-cases": "d7c7b16bb00d8d8d",
	"switch/null": "3556d70f7ac35efc",
	"switch/exhaustiveness": "5e37369ebf261a99",
	"switch-ii/assigning-in-a-switch": "3b7220bfa153bd35",
	"switch-ii/yield": "a3908002b31630c5",
	"switch-ii/omitted-yield": "183c4c510ac759e2",
	"switch-ii/exhaustiveness": "dd4fb0764bd76534",
	"switch-ii/return-a-switch": "d852da09d4ba4049",
	"switch-iii/c-style-switch": "66e115f1e005441e",
	"switch-iii/break": "83f33f12486af1a1",
	"switch-iii/fallthrough": "743a5b39cbbfac2b",
	"switch-iii/return-and-default": "b049ca66f94cb6e6",
	"switch-iii/enums-need-default": "ff386882ba0b10da",
	"switch-iii/yield": "41611f9deb8f2c62",
	"time/instant": "5025b4f49522be33",
	"time/duration": "ba565275fa07f90a",
	"time/local-date-and-time": "ba88a6a81253f3a0",
	"time/time-zones": "6a64425208d70a66",
	"time/offset-date-time": "af6070837596af04",
	"time/date": "c24f4354c9d7453e",
	"variables/declaring-variables": "c25c38887a43e86f",
	"variables/using-variables": "6599111f1342836b",
	"variables/naming": "3de830a66d16b0cf",
	"variables/reassignment": "dcb616dfda610899",
	"variables/delayed-assignment": "c8ec884f96cec457",
	"variables/types": "430f02c8f2061daa",
	"variables/final-variables": "4daf0101446db122",
	"variables/inferred-types": "f4b914a29ad8afb3",
	"virtual-threads/what-is-a-thread": "fa2aed8269fe95b9",
	"virtual-threads/waiting-is-expensive": "f2face3f20e21608",
	"virtual-threads/virtual-threads": "3a5ca0deafa86913",
	"virtual-threads/virtual-thread-executor": "1a47d987da91071c",
	"virtual-threads/when-to-use": "570eed3d4e7b213f",
	"visibility/private-methods": "e823daad721f0e8f",
	"visibility/private-fields": "7580e2e5907b6bc1",
	"visibility/invariants": "0a293cf8b3a5e30c",
	"visibility/accessors": "72d72eb157a12435",
	"visibility/getters-and-setters": "495d368b0f2cf44c",
	"what-now/where-to-go-next": "ecbfd8fc839faf9e",
	"what-now/thank-you": "dede9f716e08dd1e",
	"collections-ii/interface-family": "bfbcc98d14101368",
	"collections-ii/list-implementations": "5f41f5aa55d4b395",
	"collections-ii/set-implementations": "e494a4f6175b55e9",
	"collections-ii/map-implementations": "2fef84668fb512b5",
	"collections-ii/good-keys": "45a4fd544b56a0e0",
	"collections-ii/cheat-sheet": "0187888a5e480883",
	"collections-iii/counting": "e60231050b4956e0",
	"collections-iii/grouping": "ac6401e74923879a",
	"collections-iii/tree-navigation": "abbf73b2b76fdc82",
	"collections-iii/queues-and-stacks": "b1dcd92d20ce2f85",
	"collections-iii/priority-queue": "dae4b9814cc103da",
	"collections-iii/iteration-pitfalls": "b04a5db93e3632a8",
	"collections-iii/immutable-vs-unmodifiable": "fb9254a4903fe6c1",
	"dsa-toolkit/arrays-class": "21f7838da732f147",
	"dsa-toolkit/aslist-and-binary-search": "39f65092713ca8bd",
	"dsa-toolkit/collections-class": "b78d2f43a31b8542",
	"dsa-toolkit/comparators": "0a0c1185482be6b5",
	"dsa-toolkit/interval-comparators": "add61758230c6d54",
	"dsa-toolkit/descending-primitives": "0b60720b35f48541",
	"dsa-toolkit/string-builder": "b9a806861b688514",
	"dsa-toolkit/chars-and-counts": "ee9577b4250196e1",
	"dsa-pitfalls/fast-io": "ace944849cd362af",
	"dsa-pitfalls/integer-overflow": "5b37534f2513cf58",
	"dsa-pitfalls/overflow-traps": "eeac28ad881823ee",
	"dsa-pitfalls/boxed-equality": "a1e7fece633c08d5",
	"dsa-pitfalls/modulo": "19c57c7563d0625b",
	"dsa-pitfalls/recursion-depth": "1d3f9ed53379423c",
	"dsa-pitfalls/bit-operators": "2314f94c28000d58",
	"dsa-pitfalls/bit-tricks": "665d665187d6a2a2",
	"dsa-patterns/two-pointers": "068728c647c97e50",
	"dsa-patterns/read-write-pointers": "f9d614088c2f92e0",
	"dsa-patterns/variable-window": "99a44d65c9bdcf29",
	"dsa-patterns/fixed-window": "1142e1ba6108dc1f",
	"dsa-patterns/prefix-sums": "2d33ab6ab2a7580e",
	"dsa-patterns/subarray-sum-k": "807467345068a620",
	"dsa-patterns/monotonic-stack": "50c648c88bbf6cd9",
	"dsa-search/classic-binary-search": "e4a7413c5063a8e0",
	"dsa-search/lower-bound": "1b881878c9addf91",
	"dsa-search/search-the-answer": "82bf7803fd76191d",
	"dsa-search/hash-lookups": "154269e703d64b25",
	"dsa-search/seen-set": "f4158dd87a0dc8ef",
	"dsa-search/top-k": "ece3a9927ab2d57b",
	"dsa-graphs/graph-representation": "26d0ddbd6b76e8cf",
	"dsa-graphs/bfs-shortest-path": "b0aa422aef1d7ad6",
	"dsa-graphs/dfs-islands": "b743f2dee3bf8d07",
	"dsa-graphs/dfs-iterative-components": "2236a2bf0c6d1fda",
	"dsa-graphs/binary-trees": "5085affda64028f0",
	"dsa-graphs/level-order": "28dda6a561aa6b13",
	"dsa-graphs/topological-sort": "4075470dd6cd9fe0",
	"dsa-graphs/dijkstra": "bf45ada016050430",
	"dsa-graphs/union-find": "9121d51ede8214a4",
	"dynamic-programming/what-is-dp": "2ee52fd97d332c88",
	"dynamic-programming/memoization": "67ed15eb99d0476f",
	"dynamic-programming/tabulation": "a5b31c28ee497d8d",
	"dynamic-programming/house-robber": "3d98953c40e15aba",
	"dynamic-programming/lcs-2d": "17ece4834403141a",
	"dynamic-programming/knapsack-2d": "a82ad0ce49b94656",
	"dynamic-programming/knapsack-1d": "9c62df603c4472d2",
	"dynamic-programming/dp-recipe": "fde7850c197f3ac5",
}

/** The render frame with overlays resolved to line IDs, so the comparison survives wire-format changes. */
function normalize(frame: Frame) {
	const lineId = (index: number) => frame.lines[index]?.lineId ?? `#${index}`
	const byLineId = (ranges: Record<number, unknown>) =>
		Object.fromEntries(
			Object.entries(ranges)
				.map(([index, value]) => [lineId(Number(index)), value] as const)
				.sort(([a], [b]) => a.localeCompare(b)),
		)
	const overlay = ({ lineIndex, ...rest }: { lineIndex: number }) => ({ lineId: lineId(lineIndex), ...rest })
	return {
		...frame,
		marks: frame.marks.map(overlay),
		glows: frame.glows.map(overlay),
		squiggles: frame.squiggles.map(overlay),
		brightRanges: frame.brightRanges.map(overlay),
		bursts: frame.bursts.map(overlay),
		cursor: frame.cursor && overlay(frame.cursor),
		spotlight: frame.spotlight && { ...frame.spotlight, ranges: byLineId(frame.spotlight.ranges) },
		status: frame.status && { ...frame.status, ranges: byLineId(frame.status.ranges) },
	}
}

/** JSON with sorted keys, so property order never changes a hash. */
const canonical = (value: unknown): string =>
	JSON.stringify(value, (_key, v: unknown) =>
		v && typeof v === "object" && !Array.isArray(v)
			? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)))
			: v,
	)

const render = async () => {
	const hashes: Record<string, string> = {}
	for (const chapter of [
		annotationsChapter,
		argumentsChapter,
		arrayListChapter,
		arraysChapter,
		arraysIiChapter,
		booleansChapter,
		boxedPrimitivesChapter,
		branchingChapter,
		charactersChapter,
		classExtensionChapter,
		classesChapter,
		codeIsReadChapter,
		collectionsChapter,
		commandLineArgumentsChapter,
		compilationChapter,
		constructorsChapter,
		documentationChapter,
		encapsulationChapter,
		enumsChapter,
		exceptionsChapter,
		exceptionsIiChapter,
		filesChapter,
		firstStepsChapter,
		floatingPointChapter,
		genericsChapter,
		globalFieldsChapter,
		growableArraysChapter,
		hashMapChapter,
		hyrumsLawChapter,
		innerClassesChapter,
		instanceMethodsChapter,
		integersChapter,
		integersIiChapter,
		interfacesChapter,
		interfacesIiChapter,
		introChapter,
		java27PreviewsChapter,
		justChapter,
		lambdasChapter,
		loopsChapter,
		loopsIiChapter,
		loopsIiiChapter,
		methodsChapter,
		modulesChapter,
		multiDimensionalArraysChapter,
		multiFileProgramsChapter,
		nicheNumericsChapter,
		nullChapter,
		objectChapter,
		packagesChapter,
		packagingChapter,
		patternMatchingChapter,
		projectAsciiArtChapter,
		projectCalorieTrackerChapter,
		projectDataVisualizationChapter,
		projectMusicMakerChapter,
		projectPointOfSaleChapter,
		projectTicTacToeChapter,
		recordsChapter,
		recursionChapter,
		reflectionChapter,
		returnValuesChapter,
		sequencedCollectionsChapter,
		setupChapter,
		standardInputChapter,
		standardInputIiChapter,
		staticFieldsChapter,
		staticMethodsChapter,
		streamsChapter,
		stringsChapter,
		stringsIiChapter,
		switchChapter,
		switchIiChapter,
		switchIiiChapter,
		timeChapter,
		variablesChapter,
		virtualThreadsChapter,
		visibilityChapter,
		whatNowChapter,
		collectionsIiChapter,
		collectionsIiiChapter,
		dsaToolkitChapter,
		dsaPitfallsChapter,
		dsaPatternsChapter,
		dsaSearchChapter,
		dsaGraphsChapter,
		dynamicProgrammingChapter,
	]) {
		for (const section of compileSectionsWithGroups(chapter, { includeDrafts: true })) {
			const slideshowData = section.animation && (await compileSlideshow(section.animation))
			const steps = section.animation?.steps
			const frames = slideshowData?.frames.map((state) => normalize(expandFrame(state, slideshowData.template)))
			const digest = createHash("sha256").update(canonical({ frames, steps })).digest("hex")
			hashes[`${chapter.id}/${section.id}`] = digest.slice(0, 16)
		}
	}
	return hashes
}

describe("lesson code animations", () => {
	it("render every frame exactly as before", async () => {
		expect(await render()).toEqual(expected)
	}, 60_000)
})
