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
	"annotations/structured-comments": "c52146ba58fbca06",
	"annotations/declare-and-use": "c2fcdc08d8ed57fa",
	"annotations/elements": "2b76877af8223c93",
	"annotations/defaults": "9e1f4235bc7b61ae",
	"annotations/target-and-retention": "cc3a283fbb168f3f",
	"annotations/reading-annotations": "1e580bc6b61e6c60",
	"arguments/declaring-arguments": "871c950958a89c47",
	"arguments/calling-with-arguments": "37131bb56385b00b",
	"arguments/reassigning-arguments": "44204c9162287d3d",
	"arguments/argument-aliasing": "570452d53928a01c",
	"arguments/overloading": "ae0d9cd21d4fedf6",
	"arguments/argument-types-required": "2c4d8d5894835429",
	"array-list/growable-list": "4c96154a757aa4ad",
	"array-list/add-and-size": "3bd3a800e28e3005",
	"array-list/get-and-set": "2e879b3b6aee2a6f",
	"array-list/loop-over-items": "458c72774bd673e1",
	"array-list/remove-an-item": "8a961f33d63f648e",
	"array-list/integer-lists": "5f874246169b6d16",
	"arrays/array-initializers": "2176a8e270254277",
	"arrays/access-and-set": "1681f7fd90926a6d",
	"arrays/aliasing": "d817aa6067222c4b",
	"arrays/printing-arrays": "482126679889a680",
	"arrays/new-arrays": "87f81e7795134c72",
	"arrays-ii/arrays-sized-by-need": "7ba2dba60a956db5",
	"arrays-ii/array-default-values": "3455ad0cee06c1c5",
	"arrays-ii/populating-arrays": "edfaeb93c7a99dce",
	"booleans/true-and-false": "c1aef97d143b0555",
	"booleans/not": "fe15cee1c2396e1a",
	"booleans/and": "ed9655e9062a89d8",
	"booleans/or": "241a9465225dbded",
	"booleans/operator-precedence": "dea86dda42244b32",
	"boxed-primitives/why-boxed-primitives": "f2abe488bf3e1446",
	"boxed-primitives/the-boxed-types": "0c9d339fbdac48cf",
	"boxed-primitives/boxing-and-unboxing": "339d7ff277d75521",
	"boxed-primitives/arrays-of-boxed-primitives": "aedebeb55469cb2b",
	"branching/if": "8ad11fc38ed81527",
	"branching/else": "3658e053fa61b9e5",
	"branching/else-if": "5e08567098db085c",
	"branching/scoped-variables": "278662c672b08a14",
	"branching/conditional-operator": "81ee0d26d0798104",
	"branching/boolean-expressions": "471c81389505d5a8",
	"characters/char": "9de5158beb6909f1",
	"characters/escape-sequences": "373916164c6b07c8",
	"characters/chars-are-numbers": "247ea0d70e703a98",
	"class-extension/extend-a-class": "c9e8c4147b17dc96",
	"class-extension/inheritance-and-override": "7b002c61fd218540",
	"class-extension/final-and-protected": "9bf7c79b5fe706bf",
	"class-extension/abstract-classes": "d00a3aeecf873cd1",
	"class-extension/compared-to-interfaces": "5fadc7cd9cda0f62",
	"class-extension/breaking-encapsulation": "51f915c8d34c0821",
	"class-extension/final-classes": "c4aec13f554f7a26",
	"classes/class-declaration": "acffc47abb0216c0",
	"classes/fields-and-instances": "07ac0c5d81d3b1a0",
	"classes/field-defaults": "78089420797d1f04",
	"classes/multiple-instances-and-aliasing": "c0c2eaa258c9d5b7",
	"classes/return-multiple-values": "f4066be3e5d6e0c1",
	"code-is-read/meaning": "746322d544c68cac",
	"code-is-read/implications": "10ffdb5184611e60",
	"code-is-read/information-density": "989d0da72890d4a4",
	"code-is-read/audience": "abfb4c80451db9de",
	"code-is-read/practice": "199a93399ae896c9",
	"collections/list": "c130a554e79a7344",
	"collections/map": "8981dd98a1988623",
	"collections/set": "2ed3e4e5850d1f7e",
	"collections/arrays-as-lists": "1387b5626b090c36",
	"collections/factories": "0458e3ca66eaee47",
	"collections/specificity": "e10307a1ae3e8cc9",
	"command-line-arguments/what-are-arguments": "c1e99babaedc2d83",
	"command-line-arguments/accessing-arguments": "dcdcf89b21b23818",
	"command-line-arguments/argument-conventions": "d8f87e893ada71f1",
	"compilation/javac": "f643f4de05063875",
	"compilation/class-files": "8cf05d9c90fd67a2",
	"compilation/compile-multiple-files": "92e9128f9d214924",
	"compilation/clean-and-debug-info": "295e1aa49d382b7b",
	"compilation/running-compiled-code": "016e7d8c85ca4aa7",
	"constructors/declaration": "225a407583199cc7",
	"constructors/the-default-constructor": "c6e5416e5f59571d",
	"constructors/arguments": "15e20f2f0ce454a5",
	"constructors/final-fields": "9743f122914be076",
	"constructors/invariants": "7e121f15f0c95912",
	"constructors/overloads": "6123307aaa483474",
	"constructors/delegation": "6cff46bb5750e5cb",
	"documentation/documentation-comments": "172115deda9d305d",
	"documentation/markdown-format": "575e9032c3546f3c",
	"documentation/tags": "a8252d44c38112f3",
	"documentation/javadoc": "ed4a7dadf3b45106",
	"encapsulation/implementation-details": "79fd4baa0a765c21",
	"encapsulation/implicit-interfaces": "a0cdfe19931479f7",
	"encapsulation/methods": "22df8ce2e684ad28",
	"encapsulation/classes": "d44f07ada3d22703",
	"encapsulation/abstraction-and-coupling": "69cda4f8ac9db2d9",
	"encapsulation/leaky-abstractions": "649517142e031d1b",
	"encapsulation/information-hiding": "3c9b25863598ccf8",
	"enums/enum-declaration": "2a9904b364995fc8",
	"enums/using-enums": "c921b84bb4b842c2",
	"enums/enum-equality": "b8c9a353f6707b8a",
	"enums/enums-and-booleans": "a9dd7638bc8a3438",
	"exceptions/what-is-an-exception": "f3c967ea12212ee2",
	"exceptions/throw": "51debb7b44a63400",
	"exceptions/stack-traces": "b99014806a3cf4ff",
	"exceptions/try-catch": "6c4b0df1820a9143",
	"exceptions-ii/checked-exceptions": "60ca7e5f1a452c7a",
	"exceptions-ii/unchecked-exceptions": "d49d6573749375d5",
	"exceptions-ii/throws": "28686546e28c1ff4",
	"exceptions-ii/propagating-exceptions": "f65b79559df28db5",
	"exceptions-ii/rethrowing-exceptions": "3d81458257c5e1e5",
	"files/paths": "55d067023fa76d90",
	"files/ioexception": "c8c02cfec9580925",
	"files/write-to-a-file": "0e0a2b60d4a5170d",
	"files/read-from-a-file": "4f5b7bfbaa1df13a",
	"files/create-a-folder": "d25eaad21f6f6ba9",
	"first-steps/hello-world": "f2b228a2ec22fdcd",
	"first-steps/print-and-println": "08378df2ed17fe78",
	"first-steps/comments": "ca3c4f9f9a20d002",
	"first-steps/semicolons": "c64b800ae2e61a14",
	"first-steps/formatting": "a970ecdcf54b8a69",
	"floating-point/double": "e4cbf1e8ebbdc851",
	"floating-point/accuracy": "ebb61fb79c413c37",
	"floating-point/nan-and-infinity": "e5f82d6d40577b10",
	"floating-point/square-root": "27fd00690b42c8a1",
	"floating-point/conversions": "65a45e03ec9487aa",
	"generics/type-variables": "3f9ce162481cf2f0",
	"generics/naming-and-instantiation": "b299fa63a282d9e9",
	"generics/type-inference": "2c28ad6d6aa54936",
	"generics/generics-soundness": "cb91f2ca00d7b1b3",
	"generics/raw-types": "a6498cb26f0799a0",
	"global-fields/global-fields": "b04960e8734c020f",
	"global-fields/defaults-final-and-types": "79efc3eb9e7b923a",
	"global-fields/field-access": "0fe2c65af9fae124",
	"growable-arrays/growable-concept": "fa27d78805c8f021",
	"growable-arrays/simple-implementation": "804e9ebdb6fcd802",
	"growable-arrays/growable-usage": "4fdd2d374a3c793c",
	"growable-arrays/performance-problems": "f22e4588aff31313",
	"growable-arrays/over-allocating": "da2a216df41b8c58",
	"hash-map/why-hash-maps": "4ed1e498189fac2d",
	"hash-map/put-and-get": "59ddfa722e145a16",
	"hash-map/hash-functions": "857c0fb63176887b",
	"hash-map/identity": "06f27bd33a48d92c",
	"hash-map/appropriate-keys": "7a2d02027596c095",
	"hyrums-law/the-law": "4d8ee13dbc32cc04",
	"hyrums-law/authority-and-validity": "bbd9daf0f9e50d22",
	"hyrums-law/emergent-properties": "9583af446d007c09",
	"hyrums-law/importance": "c9b89387305d540a",
	"inner-classes/inner-declaration-and-type": "f62e31f0cd3e5282",
	"inner-classes/inner-instances": "9ac277fa36864451",
	"inner-classes/inner-scope": "a8a51c6a9edb6bda",
	"inner-classes/anonymous-main-class": "3a3e40abb8211660",
	"inner-classes/static-and-private-inner": "2af68129324a7f21",
	"instance-methods/declaring-and-calling": "47eb026026c39b9e",
	"instance-methods/using-fields": "05fd8e70ad7038d9",
	"instance-methods/derived-values": "3f8dfca848e98e55",
	"instance-methods/calling-other-methods": "6a91c7053daa0de1",
	"instance-methods/this": "b8602fa531cfb161",
	"integers/int": "ae277ba6ce698e7e",
	"integers/arithmetic": "e48ab0610303da43",
	"integers/division": "90e097da7225df40",
	"integers/going-in-circles": "fcc21bbb5e7e31d7",
	"integers/comparison": "25ee9f809d3ee5fe",
	"integers/shorthands": "7cdbbcfc55e2a652",
	"integers/limits": "f390b804d58d67fe",
	"integers-ii/integer-from-string": "3ff351343109517a",
	"integers-ii/integer-to-string": "b9724139cfb7d4c9",
	"integers-ii/base-16-literals": "c798959ad6583fe3",
	"integers-ii/base-16-strings": "574e294f763ea129",
	"integers-ii/underscores-in-literals": "d9a118fcfa30982d",
	"interfaces/interface-declaration": "3cb90c1582b34677",
	"interfaces/implementing-an-interface": "c2adfd54d7914fb4",
	"interfaces/override-and-naming": "2a4bea8ad6b6e125",
	"interfaces/interface-subtypes": "7301b77af952714c",
	"interfaces/multiple-implementations": "e095b7ffa88c82fd",
	"interfaces-ii/default-methods": "10835d962e9586d7",
	"interfaces-ii/overriding-defaults": "8814c54572b6ca33",
	"interfaces-ii/interface-extension": "542726b33e61f18e",
	"interfaces-ii/static-methods": "3448634524e2978b",
	"interfaces-ii/static-fields": "3da4bfc949528a2c",
	"intro/welcome": "44136fa355b3678a",
	"intro/welcome-controls": "44136fa355b3678a",
	"intro/welcome-settings": "44136fa355b3678a",
	"intro/about-the-book": "bddbc470ac6e538d",
	"java-27-previews/release-cadence": "c49b88727812b7cc",
	"java-27-previews/preview-features": "2240c3ec737f6193",
	"java-27-previews/primitive-patterns": "ef366fe451a966fd",
	"java-27-previews/lazy-constants": "b750f06ccb5b9f48",
	"java-27-previews/structured-concurrency": "caf93e3e2c270ca1",
	"just/why-just": "8d37aed0301593e2",
	"just/recipes": "06ebc4b5d4fccd14",
	"just/dependencies": "dd001355a4f2f107",
	"just/documenting-recipes": "f105471a3c861f34",
	"lambdas/functional-interfaces": "dfba882eea502ef0",
	"lambdas/lambda-expressions": "4a333e1abc9c545a",
	"lambdas/arguments-and-return": "8fef04518e4bf8fa",
	"lambdas/built-in-functional-interfaces": "4a0cee2a1cea03fa",
	"lambdas/method-references": "c1410d5d0da4b302",
	"lambdas/inference": "8e63660e370bebd7",
	"lambdas/checked-exceptions": "fd6e36dc00ed2e94",
	"loops/while": "443275b01eef747f",
	"loops/endless-loops-and-break": "76dab2cde2a3effa",
	"loops/continue": "c4e05991eea36efc",
	"loops/do-while": "af4d45464ecbe4c9",
	"loops/nested-loops-and-labels": "558e2eb5c2ca3b6b",
	"loops/iteration": "51c8dbd887026906",
	"loops-ii/for-loops": "01f0ed425c53b90a",
	"loops-ii/for-over-arrays": "adec8aaae35f654f",
	"loops-ii/drawing-triangles": "3e72bdef0180a102",
	"loops-ii/for-loop-details": "7ac88cd3ccea3e68",
	"loops-iii/for-each-loops": "b178ffd9a2d0fa7a",
	"loops-iii/arrays-and-var": "52ca8c935bdcd03b",
	"loops-iii/iterable-and-iterator": "e23bc421dcb70e7f",
	"loops-iii/arraylist-and-strings": "325ba68746ef9d2e",
	"loops-iii/concurrent-modifications": "a467b537e1da1b87",
	"methods/why-methods": "b38cade2b0b125d0",
	"methods/method-declaration": "6753e03d7b62663e",
	"methods/method-invocation": "dff9fb2ac8d266b1",
	"methods/method-scope": "a0186a23749b36ab",
	"methods/main-is-a-method": "27415f9c46bda618",
	"modules/module-declaration": "8cfe9b1889b64137",
	"modules/exports": "b9fb7f65fc9f98d1",
	"modules/requires": "91530a75d831ba1d",
	"modules/module-imports": "af94749836da4077",
	"modules/the-unnamed-module": "ccd194deb234d36e",
	"modules/multi-module-layout": "65608922c1b831b1",
	"multi-dimensional-arrays/grid-declaration": "3a6ebc1aa386994b",
	"multi-dimensional-arrays/grid-access": "21a95e8a9422f4a1",
	"multi-dimensional-arrays/grid-with-size": "7feb5f86c0052393",
	"multi-dimensional-arrays/grid-populate": "1cab2ab5e03750d0",
	"multi-dimensional-arrays/ragged-arrays": "4af5509fab0101ae",
	"multi-file-programs/the-src-folder-and-main": "c39464d75df2b8f7",
	"multi-file-programs/a-second-file": "1a759f3f6e5c3499",
	"multi-file-programs/file-names": "0b0786b354e230f1",
	"multi-file-programs/the-anonymous-main-class": "75af0cae5002fa9b",
	"multi-file-programs/global-fields-revisited": "47a6abcd81a12e67",
	"niche-numerics/byte": "c04f28d3cd244ea9",
	"niche-numerics/short": "2343e2118178c1cb",
	"niche-numerics/long": "381c65cd442674f3",
	"niche-numerics/unsigned": "a376cd4b3570327b",
	"niche-numerics/float": "7f1903c973f68792",
	"null/what-is-null": "0a7d7583e67e9da8",
	"null/null-absent-or-unknown": "1454e7301994ceec",
	"null/checking-for-null": "7254d596bf98f8fb",
	"null/null-pointer-exception": "b5aec6545e5502a4",
	"object/everything-is-an-object": "337f01ad6bab3864",
	"object/instanceof": "0cedcc26771e0cb0",
	"object/override-tostring": "8ea3d34cccf39878",
	"object/override-annotation": "2c902ff8120ea55b",
	"object/equals-and-hashcode": "9d5ea12ed4e8ba88",
	"object/override-equals-and-hashcode": "3651ed98ba4bbe21",
	"packages/package-declaration": "a02d00572f46c348",
	"packages/package-visibility": "786c60a9b6942e8c",
	"packages/package-imports": "bceb240ed0b6e5c1",
	"packages/default-package": "8ab23bee2e439ad5",
	"packages/public-and-package-private": "7c26dbee04d4edaf",
	"packages/subpackages-and-naming": "540bfac8bad7f6d2",
	"packaging/jar": "f121145e58686ac6",
	"packaging/change-directory": "8a288a306c5e15c9",
	"packaging/jars-on-the-module-path": "71c0f4630d4a968a",
	"packaging/main-class": "e9a980e56fc6e84c",
	"packaging/libraries": "3a124d211d15ae78",
	"pattern-matching/instanceof-patterns": "359cf4694900cf33",
	"pattern-matching/switch-type-patterns": "fe1f4b1848aab428",
	"pattern-matching/record-patterns": "0837ea7d422208cb",
	"pattern-matching/sealed-and-exhaustive": "2c3285621bb4440d",
	"pattern-matching/unnamed-variables": "f76cffee507996eb",
	"project-ascii-art/about-ascii-art": "ee7a6d8ef854ab67",
	"project-ascii-art/christmas-tree": "f2739d666e54d0d1",
	"project-calorie-tracker/about-projects": "5a304ae8f099861b",
	"project-calorie-tracker/calorie-tracker": "a9a79d71b01b6b1a",
	"project-data-visualization/data-viz-problem": "e6250a7703b9224b",
	"project-data-visualization/data-viz-goal": "ca76800a76a7bba5",
	"project-music-maker/music-maker": "19c77b2c54fc75e5",
	"project-music-maker/music-maker-start": "47433b0126fab7c6",
	"project-point-of-sale/point-of-sale": "3193c5148ae6c69b",
	"project-point-of-sale/building-it-out": "035ca57bd1874a57",
	"project-tic-tac-toe/tic-tac-toe": "1834ddaa959b06b6",
	"project-tic-tac-toe/extensions": "7cccb322c002f1a1",
	"records/record-declaration": "e13d7a9912e66311",
	"records/component-accessors": "569ad09fe0209ee7",
	"records/record-printing-and-equality": "082d4e4d64b811b3",
	"records/return-multiple-values": "81fc5a4261827e53",
	"recursion/calling-yourself": "96d77085c150b425",
	"recursion/base-case": "a96b9b16b4fdf667",
	"recursion/delegation": "3ac1c97c34e296cc",
	"recursion/recursion-and-loops": "d37c6830cd5a601c",
	"recursion/accumulators": "6c17969ce111f1f1",
	"recursion/recurse-over-strings-and-arrays": "95f83ae729175dad",
	"reflection/class-objects": "a7c8289d410dfabe",
	"reflection/fields": "2e45fd5793ab0015",
	"reflection/read-and-write": "09401f8ea12ad9dc",
	"reflection/methods": "b4b749f834d9a0a6",
	"reflection/invoke": "ba271543c0ba3b92",
	"reflection/constructors": "88e105a090c339c4",
	"return-values/returning-a-value": "ff33f5ac62cc6e1c",
	"return-values/return-exits-early": "e06421c921593a2b",
	"return-values/exhaustive-returns": "95e6b5129e8becde",
	"return-values/void-and-bare-return": "dc939e6e310f8bbd",
	"return-values/return-conversion": "e4ad5bb1f98520aa",
	"return-values/unreachable-statements": "fba8b86b3b87a7c3",
	"sequenced-collections/first-and-last": "f1afc747a0a3eec7",
	"sequenced-collections/ends-and-reversed": "a1cc367a4dad345a",
	"sequenced-collections/sequenced-maps": "68fcdfb9ce4bc90f",
	"sequenced-collections/gatherers": "0e3d30f868a532b7",
	"sequenced-collections/more-gatherers": "95ff610b11c7de8e",
	"setup/install-java": "80ad959740df5f5d",
	"setup/the-terminal": "84fc362a58b67a3a",
	"setup/run-java-programs": "473667a0016a4397",
	"standard-input/prompting": "ab707ebf03829cd6",
	"standard-input/reading-numbers": "a00e8da69c3594be",
	"standard-input-ii/reprompting": "6b79e91bb7cc14f2",
	"standard-input-ii/reprompting-with-try-catch": "1f41f2238f121cec",
	"standard-input-ii/enum-input": "ab18d5aa452510b7",
	"standard-input-ii/leniency": "0b2a8a29fdcbc316",
	"standard-input-ii/aggregating-data": "60e0149784adbae8",
	"static-fields/declaration-and-usage": "3d08e63164acc6ad",
	"static-fields/initialization": "343f08a01c0b17e6",
	"static-fields/constants-and-naming": "cbee51b66c2bcddf",
	"static-fields/controversy": "b796dd7241c58bed",
	"static-methods/declaration-and-usage": "d192f329d0c28485",
	"static-methods/scope": "420028b988ce9dd1",
	"static-methods/math": "073d2f9df09a1e3e",
	"static-methods/factories": "4cc3bd11b8e36080",
	"streams/why-streams": "933c559e11ad4a55",
	"streams/creating-streams": "9d9e00b5cb0aa58b",
	"streams/map": "fe710245966a79eb",
	"streams/filter": "dd943f641f348471",
	"streams/terminal-operations": "811ff54d5983c8be",
	"streams/collectors": "bb2c60b92e579ea3",
	"streams/purpose-of-streams": "aeb65a2bac9cd97d",
	"strings/string-literals": "a1c50417df440080",
	"strings/string-escapes": "eafe9bd3747ec23e",
	"strings/concatenation": "2fd2b342405564d6",
	"strings/string-equality": "879b19ca8cb15eb6",
	"strings/length-and-charat": "b992f6f4f0539fee",
	"strings-ii/changing-case": "05b36ee49bdfb645",
	"strings-ii/equals-ignore-case": "bb5548243bd6571f",
	"strings-ii/empty-and-blank": "5474c8174fd0fa62",
	"strings-ii/strip": "b0211f0b130eff4a",
	"switch/case-and-default": "10a0de176f632130",
	"switch/ints-and-omitted-default": "f061014642870f91",
	"switch/enums-and-combining-cases": "928cb7817fab5df8",
	"switch/null": "33b35b4d6708f2c1",
	"switch/exhaustiveness": "5e01d41bc4df2de5",
	"switch-ii/assigning-in-a-switch": "94e14e36633e9ef5",
	"switch-ii/yield": "36bc0e6e80646b50",
	"switch-ii/omitted-yield": "2674bc1efd470c64",
	"switch-ii/exhaustiveness": "9de3c4110f502fcc",
	"switch-ii/return-a-switch": "20d9591c8d4de355",
	"switch-iii/c-style-switch": "c6dc04964547972b",
	"switch-iii/break": "4b7297a9612dc40e",
	"switch-iii/fallthrough": "89c4649131b1a229",
	"switch-iii/return-and-default": "69f16bf0b70864eb",
	"switch-iii/enums-need-default": "a519379d27783298",
	"switch-iii/yield": "9df28c45ae41af52",
	"time/instant": "1ad9fca11497c41b",
	"time/duration": "d6c2b5341351bdb1",
	"time/local-date-and-time": "b73d5c0f68ef45df",
	"time/time-zones": "98a1c74037a58749",
	"time/offset-date-time": "9e378c31a6650e08",
	"time/date": "5fda28fe694d1c77",
	"variables/declaring-variables": "df00d11eba8fec93",
	"variables/using-variables": "fc4840c877486dab",
	"variables/naming": "b93f4bc079c83571",
	"variables/reassignment": "3355f64d60d6fcdb",
	"variables/delayed-assignment": "8ba522926d67216d",
	"variables/types": "d62652f045929474",
	"variables/final-variables": "230c0930b184da06",
	"variables/inferred-types": "2771235fe693f152",
	"virtual-threads/what-is-a-thread": "eaec81e72905e3ca",
	"virtual-threads/waiting-is-expensive": "61ff47aa00e752cb",
	"virtual-threads/virtual-threads": "75567ccb984d3a67",
	"virtual-threads/virtual-thread-executor": "9efa43e87f2f8f6b",
	"virtual-threads/when-to-use": "f39cebfb510f2d09",
	"visibility/private-methods": "1e13de1467190834",
	"visibility/private-fields": "2ef7367eb28ca6c0",
	"visibility/invariants": "add22e78779bb382",
	"visibility/accessors": "9a5e6e7d2c6c241e",
	"visibility/getters-and-setters": "06d4441bfb20cc54",
	"what-now/where-to-go-next": "0393582282496dda",
	"what-now/thank-you": "e7abeb6248ba4054",
	"collections-ii/interface-family": "5a2da9ec15c04d1a",
	"collections-ii/list-implementations": "2a6c1f4fc3abbef2",
	"collections-ii/list-traps": "b90b0468eb931313",
	"collections-ii/set-implementations": "5f740213e74a3320",
	"collections-ii/map-implementations": "0428527de64b0d94",
	"collections-ii/good-keys": "2dadd0154a105e96",
	"collections-iii/counting": "076fd6a3076b4b6e",
	"collections-iii/grouping": "3f9aa81eb340e5a5",
	"collections-iii/contains-key-vs-value": "7b491047e82763e6",
	"collections-iii/tree-navigation": "9236eb15e81d7ddf",
	"collections-iii/queues-and-stacks": "8d60e106c5690c28",
	"collections-iii/priority-queue": "c6223f1d05f36bbc",
	"collections-iii/iteration-pitfalls": "413bb5222433c395",
	"collections-iii/immutable-vs-unmodifiable": "a25ea633b00a15eb",
	"collections-iii/to-array": "9dd074d1db5bb6e7",
	"dsa-toolkit/arrays-class": "528f209703c6d063",
	"dsa-toolkit/aslist-and-binary-search": "0a66ab2c69684e1e",
	"dsa-toolkit/collections-class": "c3880030daf8c700",
	"dsa-toolkit/comparators": "cbe2101524e4b049",
	"dsa-toolkit/interval-comparators": "652c462ad07c57d9",
	"dsa-toolkit/string-methods": "03876ecf077ff8e5",
	"dsa-toolkit/string-comparison": "6e7adb5cf873458e",
	"dsa-toolkit/string-builder": "c74b6aa56db9fbb5",
	"dsa-toolkit/chars-and-counts": "699eeb45f675951f",
	"dsa-pitfalls/fast-io": "6550c63e7fa7bf1a",
	"dsa-pitfalls/integer-overflow": "ebaf768c682f6cc6",
	"dsa-pitfalls/boxed-equality": "2a96e2f0b0d01498",
	"dsa-pitfalls/modulo": "c621e4b9decc25a2",
	"dsa-pitfalls/math-helpers": "c8e0b5e56b2b47e9",
	"dsa-pitfalls/recursion-depth": "1fdfd7b0edba50bc",
	"dsa-pitfalls/bit-operators": "5f704c43344a0cf3",
	"dsa-pitfalls/shifts-and-masks": "983ed70116020137",
	"dsa-pitfalls/bit-tricks": "28c3e6625f84528a",
	"dsa-pitfalls/bitmask-subsets": "1aff7d6a6103377c",
	"dsa-patterns/two-pointers": "5f702e4b21aa802f",
	"dsa-patterns/read-write-pointers": "cb3201304bdf53fe",
	"dsa-patterns/variable-window": "6eb07b72ad778acb",
	"dsa-patterns/fixed-window": "e2e90aa4ca996d98",
	"dsa-patterns/prefix-sums": "9d8fb9b88526856c",
	"dsa-patterns/subarray-sum-k": "9b071e93058b0746",
	"dsa-patterns/monotonic-stack": "ad6e07ab7fc057e0",
	"dsa-search/classic-binary-search": "46b132f4143d3e51",
	"dsa-search/lower-bound": "8f2ef6807af85540",
	"dsa-search/search-the-answer": "a108c68f93264e01",
	"dsa-search/pick-your-search": "cc0cbf56ae565eeb",
	"dsa-search/hash-lookups": "f90a8ca82b0bbdb5",
	"dsa-search/seen-set": "3381b2b30a062a00",
	"dsa-search/top-k": "c099f737b4d6e0ce",
	"dsa-graphs/graph-representation": "ae469006070a9e17",
	"dsa-graphs/grid-graphs": "859c4df0b3e04278",
	"dsa-graphs/bfs-shortest-path": "57ee453dbf1a5a3a",
	"dsa-graphs/dfs-islands": "d48a4b1daade7caf",
	"dsa-graphs/binary-trees": "144f4e88e12c39b2",
	"dsa-graphs/tree-traversals": "5a191736870f2e2d",
	"dsa-graphs/level-order": "a721f32948511398",
	"dsa-graphs/topological-sort": "1da5f441dfaf2624",
	"dsa-graphs/dijkstra": "b3a0552f08b1e096",
	"dsa-graphs/union-find": "91a6575fd0de7f31",
	"dynamic-programming/what-is-dp": "9fea1d855773318d",
	"dynamic-programming/memoization": "8d8d34411cb8cdc6",
	"dynamic-programming/tabulation": "8adc0f03f80515bb",
	"dynamic-programming/house-robber": "8744382708f4f22d",
	"dynamic-programming/grid-paths": "4bed56d59bbed8e5",
	"dynamic-programming/lcs-2d": "fb212ce177695ce4",
	"dynamic-programming/knapsack-1d": "4ed1b252a82fcead",
	"dynamic-programming/dp-recipe": "e32fd7ba805d785a",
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
