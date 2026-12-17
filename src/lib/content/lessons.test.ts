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
	"annotations/structured-comments": "c4b4f2ecc31ec604",
	"annotations/declare-and-use": "eb7b5cd92ce79994",
	"annotations/elements": "a6b9c9df199de06c",
	"annotations/defaults": "a606d7fd3a92d8d4",
	"annotations/target-and-retention": "d6179865044d147e",
	"annotations/reading-annotations": "d96ac137ba499a8f",
	"arguments/declaring-arguments": "93f8b7cd49c90fe0",
	"arguments/calling-with-arguments": "dc6b0241ffa7750d",
	"arguments/reassigning-arguments": "6dea41d9e931bb33",
	"arguments/argument-aliasing": "6e4a41311b03eb0b",
	"arguments/overloading": "dfdbf3916f9eb9ff",
	"arguments/argument-types-required": "27990e5c3935e769",
	"array-list/growable-list": "4c314eaeddf75be1",
	"array-list/add-and-size": "8ef5cdc676475eab",
	"array-list/get-and-set": "520d15619eb0b503",
	"array-list/loop-over-items": "9ed7ffd5d037dec1",
	"array-list/remove-an-item": "fb87de73c1e3957c",
	"array-list/integer-lists": "deedbceb244e5416",
	"arrays/array-initializers": "67aca750c6effe93",
	"arrays/access-and-set": "9402d7be122f5e2f",
	"arrays/aliasing": "4f1f2713b6aa8c3d",
	"arrays/printing-arrays": "5a7899242da8804c",
	"arrays/new-arrays": "6146f7e49b4b88eb",
	"arrays-ii/arrays-sized-by-need": "d85604cf2ee2bb87",
	"arrays-ii/array-default-values": "02f7539238c5452a",
	"arrays-ii/populating-arrays": "1e094cd89cecc73f",
	"booleans/true-and-false": "d18a860fc5365dcb",
	"booleans/not": "7c80b03b50964f6f",
	"booleans/and": "6b3c2ae40b432972",
	"booleans/or": "861c30a17c7b2a6a",
	"booleans/operator-precedence": "582cf3ae345c9ce6",
	"boxed-primitives/why-boxed-primitives": "b682f031483ece3d",
	"boxed-primitives/the-boxed-types": "79e0dae643109472",
	"boxed-primitives/boxing-and-unboxing": "879d926560f07e97",
	"boxed-primitives/arrays-of-boxed-primitives": "0feeffb64b465c5d",
	"branching/if": "020ddcef4a6c7aa0",
	"branching/else": "4c9fd5ee57ca42ce",
	"branching/else-if": "af589c5a16e30c0c",
	"branching/scoped-variables": "efeffacc33310c4d",
	"branching/conditional-operator": "9a6e89d9c54d4899",
	"branching/boolean-expressions": "21c6ec5f8f862d3e",
	"characters/char": "bb3b6cc360780603",
	"characters/escape-sequences": "130270993ab18708",
	"characters/chars-are-numbers": "7fa5ccbdb7cb821f",
	"class-extension/extend-a-class": "e1e0fe8326d4b8b4",
	"class-extension/inheritance-and-override": "a2424d1876f0d1be",
	"class-extension/final-and-protected": "d5ea234ef594042b",
	"class-extension/abstract-classes": "9313bc5df73b7fa9",
	"class-extension/compared-to-interfaces": "7112df4bf1a1f6e1",
	"class-extension/breaking-encapsulation": "ca74b40257d48fad",
	"class-extension/final-classes": "d60007d19b8d9f6d",
	"classes/class-declaration": "b75d00697c1ae1a2",
	"classes/fields-and-instances": "0c06836165471a0a",
	"classes/field-defaults": "8fb8e8098af2c8ab",
	"classes/multiple-instances-and-aliasing": "96d527cadadc2cb2",
	"classes/return-multiple-values": "ba1596575d120687",
	"code-is-read/meaning": "ab0b0db1d55cad89",
	"code-is-read/implications": "252052fcfad1cec6",
	"code-is-read/information-density": "e6093744bd500aab",
	"code-is-read/audience": "9480e73dbad62a83",
	"code-is-read/practice": "5f3d1fdcff85befc",
	"collections/list": "281f5bef0a104d86",
	"collections/map": "2f9da341a2ffa6e5",
	"collections/set": "3bb7734a9cf42ab8",
	"collections/arrays-as-lists": "5e21cdbfcc640b08",
	"collections/factories": "6c49beee91b794e0",
	"collections/specificity": "69a274ce1a70c3c7",
	"command-line-arguments/what-are-arguments": "143ff3c0ba46ddd6",
	"command-line-arguments/accessing-arguments": "eb403a5ae0dbc516",
	"command-line-arguments/argument-conventions": "a74bd11e82d30224",
	"compilation/javac": "e27b7838e2042922",
	"compilation/class-files": "f3d8a82bad156959",
	"compilation/compile-multiple-files": "d9665e24483dbc50",
	"compilation/clean-and-debug-info": "52882ce27cd6ee39",
	"compilation/running-compiled-code": "61e5d4c9d41a938e",
	"constructors/declaration": "cc68b897c5731573",
	"constructors/the-default-constructor": "4505a793faeb13a6",
	"constructors/arguments": "25d522795aa8ca77",
	"constructors/final-fields": "991e3ddeb50c0699",
	"constructors/invariants": "ec102c5ce6c77016",
	"constructors/overloads": "bf82c8f186f67bef",
	"constructors/delegation": "21980c56c4096b5c",
	"documentation/documentation-comments": "16831ad7aafba141",
	"documentation/markdown-format": "0a2984babb024a2d",
	"documentation/tags": "cc66ad48694cd001",
	"documentation/javadoc": "ef33a74e176ec52a",
	"encapsulation/implementation-details": "0d72ebf76261c80d",
	"encapsulation/implicit-interfaces": "a65b70bac333794f",
	"encapsulation/methods": "9d4699af8b81b368",
	"encapsulation/classes": "1cc96efdb6159104",
	"encapsulation/abstraction-and-coupling": "20a62ba99993c667",
	"encapsulation/leaky-abstractions": "803662e0b84e3280",
	"encapsulation/information-hiding": "348812d8658bf337",
	"enums/enum-declaration": "1889afbfe0c9eea9",
	"enums/using-enums": "1a1be1312a821868",
	"enums/enum-equality": "22c840a57e14600a",
	"enums/enums-and-booleans": "94b9f36f0c003398",
	"exceptions/what-is-an-exception": "111117625f4735d6",
	"exceptions/throw": "488d26ead3b88d8c",
	"exceptions/stack-traces": "13c4dc8a18ab3747",
	"exceptions/try-catch": "a875d69f36e4e499",
	"exceptions-ii/checked-exceptions": "2f70c89edb4a35b5",
	"exceptions-ii/unchecked-exceptions": "8130f87cf332266d",
	"exceptions-ii/throws": "30263822c832f35e",
	"exceptions-ii/propagating-exceptions": "7501f839597d6865",
	"exceptions-ii/rethrowing-exceptions": "5a5ee63ecffe5986",
	"files/paths": "60edb9c76f534b28",
	"files/ioexception": "331b4504c0886daa",
	"files/write-to-a-file": "38c45b853d1f4941",
	"files/read-from-a-file": "23aae0c1661798f0",
	"files/create-a-folder": "7b08b6903a1d2d59",
	"first-steps/hello-world": "d694913ec9031818",
	"first-steps/print-and-println": "8dc0b762d818ac7c",
	"first-steps/comments": "768a2200402b9413",
	"first-steps/semicolons": "01c752fab2e842ce",
	"first-steps/formatting": "b9c4050845315639",
	"floating-point/double": "3b5a4f758b263ea6",
	"floating-point/accuracy": "c00dd57ebbe71d59",
	"floating-point/nan-and-infinity": "1ee447828db41592",
	"floating-point/square-root": "1d0a68ee8378f135",
	"floating-point/conversions": "80c6e75e28e2a38f",
	"generics/type-variables": "6a34981a822c3fdc",
	"generics/naming-and-instantiation": "2291cf1e13241d01",
	"generics/type-inference": "3d531c6e6fd6508d",
	"generics/generics-soundness": "eed45d60be9d8a94",
	"generics/raw-types": "e993ea41d617057b",
	"global-fields/global-fields": "944b6bace1676ed7",
	"global-fields/defaults-final-and-types": "75cd629c2d30cbf0",
	"global-fields/field-access": "053af0ca3633d875",
	"growable-arrays/growable-concept": "768c1699badb769c",
	"growable-arrays/simple-implementation": "f59d3eafe04498b6",
	"growable-arrays/growable-usage": "29ecb0cb81f72c89",
	"growable-arrays/performance-problems": "2bb20ccbff6eb960",
	"growable-arrays/over-allocating": "b6fa0ae368c2c31f",
	"hash-map/why-hash-maps": "e74850f467aacbd6",
	"hash-map/put-and-get": "c8baf86931bf12fd",
	"hash-map/hash-functions": "fc2f46f0aebd591b",
	"hash-map/identity": "d00332c845652337",
	"hash-map/appropriate-keys": "31ee491603281f1e",
	"hyrums-law/the-law": "4bc6abaa9b8a7b8b",
	"hyrums-law/authority-and-validity": "151f68f4fac5b846",
	"hyrums-law/emergent-properties": "82b262f975aef1c5",
	"hyrums-law/importance": "64ca8000f1e16d38",
	"inner-classes/inner-declaration-and-type": "c7b51da80772ad2f",
	"inner-classes/inner-instances": "45bc22ae5078a9c5",
	"inner-classes/inner-scope": "9310c60d9451121a",
	"inner-classes/anonymous-main-class": "32dd255c8b89006a",
	"inner-classes/static-and-private-inner": "a0ea708444eda77e",
	"instance-methods/declaring-and-calling": "735b85ccb32d65c5",
	"instance-methods/using-fields": "6ea896d08a556159",
	"instance-methods/derived-values": "94b6d0e61d0c4d73",
	"instance-methods/calling-other-methods": "d3e118722560d3d2",
	"instance-methods/this": "7a6bd581df0544a6",
	"integers/int": "6682c6de843e59f9",
	"integers/arithmetic": "1824c1130f4da152",
	"integers/division": "19f4392f70f0544c",
	"integers/going-in-circles": "ef142d33f4a4e8f6",
	"integers/comparison": "f5e46e260edeba9f",
	"integers/shorthands": "bcfcf3d108aa57ef",
	"integers/limits": "a81b6d296683ae91",
	"integers-ii/integer-from-string": "f08ea0b49c32eff3",
	"integers-ii/integer-to-string": "7eebf61d4ac643eb",
	"integers-ii/base-16-literals": "0749aafb5b1681e1",
	"integers-ii/base-16-strings": "ee87ed86af535a31",
	"integers-ii/underscores-in-literals": "890ec0f2a463f735",
	"interfaces/interface-declaration": "dea7f440fe2056f5",
	"interfaces/implementing-an-interface": "b25ef70bdb67e8ac",
	"interfaces/override-and-naming": "a72cad826114a212",
	"interfaces/interface-subtypes": "656e09d85be848d1",
	"interfaces/multiple-implementations": "7efeea47c8842043",
	"interfaces-ii/default-methods": "7bce38429df22bad",
	"interfaces-ii/overriding-defaults": "15e1772ec1324917",
	"interfaces-ii/interface-extension": "9873bfd67c33148a",
	"interfaces-ii/static-methods": "edc02c786975861d",
	"interfaces-ii/static-fields": "9d6b04bf2d780648",
	"intro/welcome": "44136fa355b3678a",
	"intro/welcome-controls": "44136fa355b3678a",
	"intro/welcome-settings": "44136fa355b3678a",
	"intro/about-the-book": "5d5f2eec59587590",
	"java-27-previews/release-cadence": "e871ecfb9a137011",
	"java-27-previews/preview-features": "eca6a4c230fa5a13",
	"java-27-previews/primitive-patterns": "1a80e474b7f66734",
	"java-27-previews/lazy-constants": "08a0545da6d2d7b6",
	"java-27-previews/structured-concurrency": "79ebd506e2fad7d4",
	"just/why-just": "57fdab52a276e897",
	"just/recipes": "60fcf0d4e344c0fe",
	"just/dependencies": "ce611494ce5708ba",
	"just/documenting-recipes": "8145a27bfa7af920",
	"lambdas/functional-interfaces": "460bb37edb7bccf8",
	"lambdas/lambda-expressions": "f0836ccadae9d46b",
	"lambdas/arguments-and-return": "11f03d35f15d996f",
	"lambdas/built-in-functional-interfaces": "3d8615ca072da2bd",
	"lambdas/method-references": "7e1c1322a7284ecf",
	"lambdas/inference": "3e32484678789ba8",
	"lambdas/checked-exceptions": "be99a4da644186a3",
	"loops/while": "66139f7e9325fddc",
	"loops/endless-loops-and-break": "8df79ac12570e60a",
	"loops/continue": "a8d705a518c64738",
	"loops/do-while": "a9926293c06f28bf",
	"loops/nested-loops-and-labels": "42ed3219e19de7b9",
	"loops/iteration": "4bd015ec62cc6c9e",
	"loops-ii/for-loops": "ac6f181a62cf21fd",
	"loops-ii/for-over-arrays": "0ccb978491f9412d",
	"loops-ii/drawing-triangles": "f6c392dc8fb6d1a1",
	"loops-ii/for-loop-details": "f62f9503a5adc57c",
	"loops-iii/for-each-loops": "2a8a68e90e767bb2",
	"loops-iii/arrays-and-var": "7e22a39a230b041d",
	"loops-iii/iterable-and-iterator": "d80a1f7516eace58",
	"loops-iii/arraylist-and-strings": "590e7e6091353801",
	"loops-iii/concurrent-modifications": "c9c33e9961208a48",
	"methods/why-methods": "90cbb3abf6448403",
	"methods/method-declaration": "69dae1d9507cf6e5",
	"methods/method-invocation": "53e1ccb39bc5e4d4",
	"methods/method-scope": "dd0952d591045bb7",
	"methods/main-is-a-method": "79fcc3a0a0422565",
	"modules/module-declaration": "325319f574970b95",
	"modules/exports": "3a64c5de3a1bc3ff",
	"modules/requires": "4350c5d3b475aa27",
	"modules/module-imports": "62e6199909c3aadb",
	"modules/the-unnamed-module": "ebebdd5db7371693",
	"modules/multi-module-layout": "82f8b51ebcb2088b",
	"multi-dimensional-arrays/grid-declaration": "1b6fe3fdc5a9d8a4",
	"multi-dimensional-arrays/grid-access": "87ace2b0af4d78fa",
	"multi-dimensional-arrays/grid-with-size": "3ded138f556c44f3",
	"multi-dimensional-arrays/grid-populate": "f5304a00b46966b9",
	"multi-dimensional-arrays/ragged-arrays": "8812ca58f90a5317",
	"multi-file-programs/the-src-folder-and-main": "695f6f94afea20c0",
	"multi-file-programs/a-second-file": "98f8547265958015",
	"multi-file-programs/file-names": "cf1f22f219e972df",
	"multi-file-programs/the-anonymous-main-class": "8c42112fa32de5d3",
	"multi-file-programs/global-fields-revisited": "4e9907ddb5723942",
	"niche-numerics/byte": "86de3ce0ad59b8ed",
	"niche-numerics/short": "0e8b45ad3a4d6cac",
	"niche-numerics/long": "c88065c3cc9ba157",
	"niche-numerics/unsigned": "c8fe3e3ed881c057",
	"niche-numerics/float": "d3319205b76e504f",
	"null/what-is-null": "b062cf944b34d229",
	"null/null-absent-or-unknown": "8b139fc5b6793622",
	"null/checking-for-null": "679b3452aafe3df5",
	"null/null-pointer-exception": "95918385bd2d4539",
	"object/everything-is-an-object": "dcd77efaf84a9886",
	"object/instanceof": "559e524661344083",
	"object/override-tostring": "75a14666ee25917a",
	"object/override-annotation": "09f056c66c0a99d6",
	"object/equals-and-hashcode": "a1d500203665b4e1",
	"object/override-equals-and-hashcode": "40d10d021c79d9e7",
	"packages/package-declaration": "8a0df923f7edbec9",
	"packages/package-visibility": "605b16ee6e2713a4",
	"packages/package-imports": "54aac45b8889c943",
	"packages/default-package": "6c87eb2f0f90036d",
	"packages/public-and-package-private": "9366ad638e6b2910",
	"packages/subpackages-and-naming": "771f5f794a756efa",
	"packaging/jar": "6eb6d234c8544fce",
	"packaging/change-directory": "55e902db57bcd2d6",
	"packaging/jars-on-the-module-path": "164656a4417508ae",
	"packaging/main-class": "4b5182686befa8ad",
	"packaging/libraries": "d5a019af49787d65",
	"pattern-matching/instanceof-patterns": "057aff7d5b6b26e7",
	"pattern-matching/switch-type-patterns": "150e9a4b8bb3833a",
	"pattern-matching/record-patterns": "ffd270d21110a157",
	"pattern-matching/sealed-and-exhaustive": "ba18a33befe054d1",
	"pattern-matching/unnamed-variables": "db94eada89de43ee",
	"project-ascii-art/about-ascii-art": "2d47a1270c846141",
	"project-ascii-art/christmas-tree": "96b82f269a8f8d51",
	"project-calorie-tracker/about-projects": "589a99dd1e2bbee1",
	"project-calorie-tracker/calorie-tracker": "b7a95038c99a9d42",
	"project-data-visualization/data-viz-problem": "df5ff0465524d731",
	"project-data-visualization/data-viz-goal": "16c49f32244b4fd0",
	"project-music-maker/music-maker": "e1df63fe2f9a620b",
	"project-music-maker/music-maker-start": "a153bec1e0307841",
	"project-point-of-sale/point-of-sale": "b5f309a9e6e6875a",
	"project-point-of-sale/building-it-out": "cd44a7b08cfb54c5",
	"project-tic-tac-toe/tic-tac-toe": "a36117076ea6d8c1",
	"project-tic-tac-toe/extensions": "0194125629e66025",
	"records/record-declaration": "0c782d57700f4d70",
	"records/component-accessors": "49245619ed0a97b0",
	"records/record-printing-and-equality": "a377883d4bf64276",
	"records/return-multiple-values": "e9f308d8fc1837eb",
	"recursion/calling-yourself": "3d76b06f8555a2d5",
	"recursion/base-case": "027e1f7edd1128a6",
	"recursion/delegation": "605b575ef14348e3",
	"recursion/recursion-and-loops": "a76408cf10a490f9",
	"recursion/accumulators": "4c05c072440080e0",
	"recursion/recurse-over-strings-and-arrays": "305eaa2cac9b3d38",
	"reflection/class-objects": "4da2e2746666648e",
	"reflection/fields": "ed910d5eb40294ea",
	"reflection/read-and-write": "4de88ec8c8a87373",
	"reflection/methods": "886f1734e40383b1",
	"reflection/invoke": "103511ebe455e1e4",
	"reflection/constructors": "0f77640de5170bb8",
	"return-values/returning-a-value": "09264a9b2f4e9506",
	"return-values/return-exits-early": "a544bfe7f733d931",
	"return-values/exhaustive-returns": "2f6ab92b837d6db5",
	"return-values/void-and-bare-return": "b6c4c0514e78872d",
	"return-values/return-conversion": "bb2c2889a89b2a5b",
	"return-values/unreachable-statements": "a0903cd530af2bc6",
	"sequenced-collections/first-and-last": "f48bc2291cfd408d",
	"sequenced-collections/ends-and-reversed": "ee02dc33a6b3ef11",
	"sequenced-collections/sequenced-maps": "708fd75954c9e973",
	"sequenced-collections/gatherers": "8c73db8434bb5680",
	"sequenced-collections/more-gatherers": "7402d39fd60766bd",
	"setup/install-java": "2de7d8205ac35bdd",
	"setup/the-terminal": "ed3fa1dd6868cf12",
	"setup/run-java-programs": "356c3eace7547f96",
	"standard-input/prompting": "866060ae7ffdc4e9",
	"standard-input/reading-numbers": "ffe2ceaff5689804",
	"standard-input-ii/reprompting": "f04f2fba4737b9cd",
	"standard-input-ii/reprompting-with-try-catch": "78c019e66e2de101",
	"standard-input-ii/enum-input": "f1442b263ca93015",
	"standard-input-ii/leniency": "7b2357656ae6d6c4",
	"standard-input-ii/aggregating-data": "c5507d1d7991b0ac",
	"static-fields/declaration-and-usage": "b549f5045ebc9568",
	"static-fields/initialization": "10411ee64c08eab4",
	"static-fields/constants-and-naming": "c6d9df7b2f779824",
	"static-fields/controversy": "ef1fd9219f083862",
	"static-methods/declaration-and-usage": "247641ffdc67e9a0",
	"static-methods/scope": "a9b32d48cb3da311",
	"static-methods/math": "72a9cecee106f692",
	"static-methods/factories": "c91ac5347054a42c",
	"streams/why-streams": "01e053f956efc08f",
	"streams/creating-streams": "97694618a0eeede8",
	"streams/map": "077f1b47ab60f993",
	"streams/filter": "1c57953eb24e91eb",
	"streams/terminal-operations": "13ef4fd224644ff5",
	"streams/collectors": "5514683f484fe7ba",
	"streams/purpose-of-streams": "3bf06b221d293de4",
	"strings/string-literals": "3960560abdf4e842",
	"strings/string-escapes": "769f51d1b7fa0a91",
	"strings/concatenation": "238dafdee19dfa14",
	"strings/string-equality": "2f978e82f4b53c20",
	"strings/length-and-charat": "fbbc35fb3fcf5d99",
	"strings-ii/changing-case": "1ca8cc4d3221241f",
	"strings-ii/equals-ignore-case": "131ac8f506ede127",
	"strings-ii/empty-and-blank": "e35cf86779ec4286",
	"strings-ii/strip": "2bbdc22d6542af29",
	"switch/case-and-default": "84edfd27fcfb2fef",
	"switch/ints-and-omitted-default": "5e5b6a2b52d72eff",
	"switch/enums-and-combining-cases": "f19850443083c261",
	"switch/null": "23a43154b98aac46",
	"switch/exhaustiveness": "0fb8e808e87e6349",
	"switch-ii/assigning-in-a-switch": "3c7e492f6631c94a",
	"switch-ii/yield": "9ff9d3f2c193b9eb",
	"switch-ii/omitted-yield": "b68c75215321a9b8",
	"switch-ii/exhaustiveness": "2af846bb6b29bde1",
	"switch-ii/return-a-switch": "a8527534b42dcd32",
	"switch-iii/c-style-switch": "d8c9174df64de032",
	"switch-iii/break": "e00b9b55b0315e76",
	"switch-iii/fallthrough": "994719f24691b5fd",
	"switch-iii/return-and-default": "36963f81911e9728",
	"switch-iii/enums-need-default": "74f47c5ea128a36b",
	"switch-iii/yield": "5e33bb099a25adf6",
	"time/instant": "f83372ecb863525a",
	"time/duration": "27cb082190d2459f",
	"time/local-date-and-time": "bf8a3230e2b6ccab",
	"time/time-zones": "34115a8900f2ecd9",
	"time/offset-date-time": "69d1b5e7be33297f",
	"time/date": "7d082c421cddd44a",
	"variables/declaring-variables": "88ec4ed2ccf54cc9",
	"variables/using-variables": "5354b74b1c9c6567",
	"variables/naming": "68ddc71f7b041e8c",
	"variables/reassignment": "c1d34513726b7ade",
	"variables/delayed-assignment": "c965581b23a0f30c",
	"variables/types": "4a4faa0fdb1709e9",
	"variables/final-variables": "47ee24f3e1397267",
	"variables/inferred-types": "5d84443f462924f5",
	"virtual-threads/what-is-a-thread": "d9ffffcf0c92316a",
	"virtual-threads/waiting-is-expensive": "75d7a92a0dabdaa0",
	"virtual-threads/virtual-threads": "5dc4c4e9207830b8",
	"virtual-threads/virtual-thread-executor": "41f7410912d5be51",
	"virtual-threads/when-to-use": "6026cf0bc62966d2",
	"visibility/private-methods": "7789bfd583c1096e",
	"visibility/private-fields": "9c03549b9d4f2d7a",
	"visibility/invariants": "1bd1b1b3c880fdb5",
	"visibility/accessors": "6d27d303f8ae2b7a",
	"visibility/getters-and-setters": "498b0971580af4b3",
	"what-now/where-to-go-next": "3e4946f636523fd9",
	"what-now/thank-you": "aa85a1745d3766c1",
	"collections-ii/interface-family": "51e4763cf1a489be",
	"collections-ii/list-implementations": "31026adf53bdaa4e",
	"collections-ii/set-implementations": "ac561479fc800f54",
	"collections-ii/map-implementations": "47c2d0a682067436",
	"collections-ii/good-keys": "69d9ad53c3d9f3d3",
	"collections-ii/cheat-sheet": "326e32a655be9200",
	"collections-iii/counting": "c9d02bef810b95c1",
	"collections-iii/grouping": "5010870559ea661a",
	"collections-iii/tree-navigation": "c7c2b175468d1d5d",
	"collections-iii/queues-and-stacks": "d3a9379f1c6b5424",
	"collections-iii/priority-queue": "220401883e484f7c",
	"collections-iii/iteration-pitfalls": "7e260c862276eb1a",
	"collections-iii/immutable-vs-unmodifiable": "e962c5a90b716093",
	"dsa-toolkit/arrays-class": "9dafc05e7bcf8816",
	"dsa-toolkit/aslist-and-binary-search": "5d4d68c56aa66849",
	"dsa-toolkit/collections-class": "8c85bc4268307efa",
	"dsa-toolkit/comparators": "1c4c85d4cef4f813",
	"dsa-toolkit/interval-comparators": "92fbbc39c588d709",
	"dsa-toolkit/descending-primitives": "6129a097aae56b14",
	"dsa-toolkit/string-builder": "e4d0d2ef55825628",
	"dsa-toolkit/chars-and-counts": "022cc0306fdf6e5f",
	"dsa-pitfalls/fast-io": "ff7f34ddc70d38bf",
	"dsa-pitfalls/integer-overflow": "4e9da2bdc5bb6700",
	"dsa-pitfalls/overflow-traps": "469f854e293101ce",
	"dsa-pitfalls/boxed-equality": "2dee5374785775f6",
	"dsa-pitfalls/modulo": "f50b04b43ca838a9",
	"dsa-pitfalls/recursion-depth": "a6d7e2f9c6d95863",
	"dsa-pitfalls/bit-operators": "ac4d26dcbdac4efa",
	"dsa-pitfalls/bit-tricks": "9d39c642e12117d9",
	"dsa-patterns/two-pointers": "19d55dd5c56bf74b",
	"dsa-patterns/read-write-pointers": "63d7f783c2fa0743",
	"dsa-patterns/variable-window": "e684e2bdcb215a3d",
	"dsa-patterns/fixed-window": "86547600ca29f3d9",
	"dsa-patterns/prefix-sums": "65d2c3e6e1a051f1",
	"dsa-patterns/subarray-sum-k": "6759905409027c60",
	"dsa-patterns/monotonic-stack": "5ab96e3ba7bcfca4",
	"dsa-search/classic-binary-search": "7cd5a3bfd4f28b54",
	"dsa-search/lower-bound": "96d2030446f190ec",
	"dsa-search/search-the-answer": "b2c8fddc153d7c6a",
	"dsa-search/hash-lookups": "40dd8771ab609bb1",
	"dsa-search/seen-set": "9ebed104d0212df4",
	"dsa-search/top-k": "12e942574b069bc9",
	"dsa-graphs/graph-representation": "1a269c6d85b45629",
	"dsa-graphs/bfs-shortest-path": "d6dfd39da9957e54",
	"dsa-graphs/dfs-islands": "82701dd083a52eb4",
	"dsa-graphs/dfs-iterative-components": "880ae3dd88df926b",
	"dsa-graphs/binary-trees": "5598ca256fd71a94",
	"dsa-graphs/level-order": "a0ff48a64c7c6501",
	"dsa-graphs/topological-sort": "7f096bfd33eabaa4",
	"dsa-graphs/dijkstra": "f3f70ce3fdf65206",
	"dsa-graphs/union-find": "da23fbe8743b283f",
	"dynamic-programming/what-is-dp": "27fa828c87504c3b",
	"dynamic-programming/memoization": "35057209f305807c",
	"dynamic-programming/tabulation": "7558f8a44ef2b94d",
	"dynamic-programming/house-robber": "8b4c40b5d00d09cc",
	"dynamic-programming/lcs-2d": "5f7c057a072b70fd",
	"dynamic-programming/knapsack-2d": "772cf7083b8ccba2",
	"dynamic-programming/knapsack-1d": "f742197d59c40e5e",
	"dynamic-programming/dp-recipe": "f345f9c81c5e4fac",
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
