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
	"annotations/structured-comments": "1df57b954f09be1b",
	"annotations/declare-and-use": "3ea9274b468bc333",
	"annotations/elements": "99bec3848c0b6351",
	"annotations/defaults": "dacf9355c496b3b4",
	"annotations/target-and-retention": "06b19b3b713070f4",
	"annotations/reading-annotations": "ff8a725dddc4c0e2",
	"arguments/declaring-arguments": "8cd3ccac6ac827ea",
	"arguments/calling-with-arguments": "f3d1b443a41721be",
	"arguments/reassigning-arguments": "e01e1e5e4f0b5670",
	"arguments/argument-aliasing": "5585e41fc31fb247",
	"arguments/overloading": "74be39f4df104477",
	"arguments/argument-types-required": "3e39bd5d870d617a",
	"array-list/growable-list": "d04efbf5483db9e4",
	"array-list/add-and-size": "63d7dfa94d89d0ef",
	"array-list/get-and-set": "31595f5f217be9c1",
	"array-list/loop-over-items": "c85b2144d768f77a",
	"array-list/remove-an-item": "1725e10dbb19bb29",
	"array-list/integer-lists": "2dddd3ce4dcf32fc",
	"arrays/array-initializers": "acdd1278ab2c86a0",
	"arrays/access-and-set": "d18681f1bca8d2f7",
	"arrays/aliasing": "3a66594ee999cc25",
	"arrays/printing-arrays": "1b246f5308431dca",
	"arrays/new-arrays": "05e697f88fec4a3c",
	"arrays-ii/arrays-sized-by-need": "c26c81f186ab72ca",
	"arrays-ii/array-default-values": "2d8f3885dce2bf7e",
	"arrays-ii/populating-arrays": "4b2e1f1890949d45",
	"booleans/true-and-false": "5b95e1e733b33bda",
	"booleans/not": "c8a6d75c8a5a5196",
	"booleans/and": "9cbc013f8541a254",
	"booleans/or": "d8586b2cd6197124",
	"booleans/operator-precedence": "bbfe0ef0bf987777",
	"boxed-primitives/why-boxed-primitives": "3ee0e1ac584fc7f9",
	"boxed-primitives/the-boxed-types": "cfc5e70e6687d10a",
	"boxed-primitives/boxing-and-unboxing": "6e7c58d5f0ec902e",
	"boxed-primitives/arrays-of-boxed-primitives": "adf0dde79fcbbe84",
	"branching/if": "c80384676a6cce73",
	"branching/else": "96ca22e0e7677042",
	"branching/else-if": "d31b16700d45a0f6",
	"branching/scoped-variables": "eb27c9c13187bbf4",
	"branching/conditional-operator": "b6cc4ddb7b5cd6c3",
	"branching/boolean-expressions": "e3dd044081e79ebb",
	"characters/char": "bcf664685814f06c",
	"characters/escape-sequences": "78f479a8401fd184",
	"characters/chars-are-numbers": "5f5efca26bf2000a",
	"class-extension/extend-a-class": "cd96b4009da69cef",
	"class-extension/inheritance-and-override": "56828f9b101f4bf5",
	"class-extension/final-and-protected": "06c7a79c0e240a11",
	"class-extension/abstract-classes": "e0e252bb2fe3f578",
	"class-extension/compared-to-interfaces": "e8dec53bb5895ec3",
	"class-extension/breaking-encapsulation": "75c347be1f0a1e56",
	"class-extension/final-classes": "a8fe5bb0bfb40dc0",
	"classes/class-declaration": "b49d82fcfd19de7e",
	"classes/fields-and-instances": "c38ee519589bf7f8",
	"classes/field-defaults": "42287016e20c3be6",
	"classes/multiple-instances-and-aliasing": "a52683faa4d575f8",
	"classes/return-multiple-values": "788293258c8a2290",
	"code-is-read/meaning": "6c4b0a9d0e182fe3",
	"code-is-read/implications": "f9e6ba42c1b4c6d6",
	"code-is-read/information-density": "fd43d12b629fbfe6",
	"code-is-read/audience": "b2fff21545c8c53a",
	"code-is-read/practice": "3734a766190d4679",
	"collections/list": "4b6669dc8924402d",
	"collections/map": "010cc6d2d390011e",
	"collections/set": "6a3cc6f98dd4ac64",
	"collections/arrays-as-lists": "a5edae998b16edef",
	"collections/factories": "fe3e9bd5dff37ded",
	"collections/specificity": "bfbdcb707aa357ee",
	"command-line-arguments/what-are-arguments": "c73455cc991c4c95",
	"command-line-arguments/accessing-arguments": "6a036147b4130347",
	"command-line-arguments/argument-conventions": "666a903a15b58055",
	"compilation/javac": "24d5ba6b82039974",
	"compilation/class-files": "a4f8d5e985f41119",
	"compilation/compile-multiple-files": "318e8e4d587905a3",
	"compilation/clean-and-debug-info": "6eab8bf7a07ad179",
	"compilation/running-compiled-code": "3146332b56f59461",
	"constructors/declaration": "0888ca27143fc937",
	"constructors/the-default-constructor": "cc0a7e2dbfde0ee5",
	"constructors/arguments": "444504db287c641c",
	"constructors/final-fields": "757031353829de32",
	"constructors/invariants": "ae352eba158145dc",
	"constructors/overloads": "a37f0534677337a6",
	"constructors/delegation": "6f9ad5799ec72ddd",
	"documentation/documentation-comments": "3e707f8937e1de58",
	"documentation/markdown-format": "82aa470aaf421f3d",
	"documentation/tags": "f47b23a1a8629762",
	"documentation/javadoc": "2ad95584d167f61f",
	"encapsulation/implementation-details": "a9bf8761f142e7b2",
	"encapsulation/implicit-interfaces": "6f4900f2bfd659c5",
	"encapsulation/methods": "acea7cbad82e815d",
	"encapsulation/classes": "747f32d63fad7851",
	"encapsulation/abstraction-and-coupling": "94559dde1333a0c4",
	"encapsulation/leaky-abstractions": "afa08d520bf91393",
	"encapsulation/information-hiding": "a76521ee2b25f440",
	"enums/enum-declaration": "894763bc08bd8636",
	"enums/using-enums": "0f44a2d703bae4e9",
	"enums/enum-equality": "2ffd7b8dfcea7ee0",
	"enums/enums-and-booleans": "f6ed938f527a8e63",
	"exceptions/what-is-an-exception": "7d6b6665cd02190f",
	"exceptions/throw": "534466d01fea9a59",
	"exceptions/stack-traces": "30306c02640ba298",
	"exceptions/try-catch": "c007bcaca78d2f37",
	"exceptions-ii/checked-exceptions": "bb688904f56e1f5a",
	"exceptions-ii/unchecked-exceptions": "95c6c3f82101498f",
	"exceptions-ii/throws": "cca0520089df8891",
	"exceptions-ii/propagating-exceptions": "59579ca3d64a7da8",
	"exceptions-ii/rethrowing-exceptions": "8b8d05695a055a5c",
	"files/paths": "ddec4bb9a479d23d",
	"files/ioexception": "95f2889f457a300b",
	"files/write-to-a-file": "16014dd3292808c0",
	"files/read-from-a-file": "fcf03761c4f9b10f",
	"files/create-a-folder": "96bdaacedec91299",
	"first-steps/hello-world": "e3ba1c588a8af8d7",
	"first-steps/print-and-println": "302a52bf369a04f5",
	"first-steps/comments": "21142e437a24956f",
	"first-steps/semicolons": "b82650d65a962b11",
	"first-steps/formatting": "c170fab84c98363a",
	"floating-point/double": "372067ca8a6515de",
	"floating-point/accuracy": "8ed51ad03399a5a3",
	"floating-point/nan-and-infinity": "80705dcd199c90a0",
	"floating-point/square-root": "ffcefeb54565d6f0",
	"floating-point/conversions": "667c79e0f831afc2",
	"generics/type-variables": "22159aad57cd7f4a",
	"generics/naming-and-instantiation": "1ccc16dada4fc46f",
	"generics/type-inference": "5db55450cd8d67f3",
	"generics/generics-soundness": "c79b86eab90acaf9",
	"generics/raw-types": "3376393bee0a7655",
	"global-fields/global-fields": "e3c95b9f3f1bc40f",
	"global-fields/defaults-final-and-types": "0c1a9eec8dcb1499",
	"global-fields/field-access": "2e5aeb6355df0213",
	"growable-arrays/growable-concept": "fa3c1e268dc480aa",
	"growable-arrays/simple-implementation": "5cd88e509e0f8d5f",
	"growable-arrays/growable-usage": "90607d4a55bb8b7a",
	"growable-arrays/performance-problems": "835f771248eb874c",
	"growable-arrays/over-allocating": "01885b7ac5125edf",
	"hash-map/why-hash-maps": "76646df1bb405d41",
	"hash-map/put-and-get": "66d16bdb325ba43b",
	"hash-map/hash-functions": "fa256c56b0c5b4b5",
	"hash-map/identity": "fba0c15295b249b7",
	"hash-map/appropriate-keys": "18e69e428c73437d",
	"hyrums-law/the-law": "fa8d8e4821b61503",
	"hyrums-law/authority-and-validity": "bccd037ce6d01739",
	"hyrums-law/emergent-properties": "a244b40d2fab1a24",
	"hyrums-law/importance": "2d78169681666989",
	"inner-classes/inner-declaration-and-type": "8bc9f8d70d192ddc",
	"inner-classes/inner-instances": "d58938d0c06673d1",
	"inner-classes/inner-scope": "361f0c48ada38e85",
	"inner-classes/anonymous-main-class": "efaa96bd5ed836f9",
	"inner-classes/static-and-private-inner": "688efd9a6e5a37cf",
	"instance-methods/declaring-and-calling": "c8b21a14a9adbc37",
	"instance-methods/using-fields": "c21151bfb71ae588",
	"instance-methods/derived-values": "6b6f5f2a5bbfb0f6",
	"instance-methods/calling-other-methods": "87619d947d158fb4",
	"instance-methods/this": "acc8dc0d9f1b2a9e",
	"integers/int": "9afe27eb7924dcd6",
	"integers/arithmetic": "a9de94bd0ac097d6",
	"integers/division": "a482dac0167a5ebb",
	"integers/going-in-circles": "65ca6179e4c90697",
	"integers/comparison": "bdc37f46361e3634",
	"integers/shorthands": "2a75afe6a26a06fe",
	"integers/limits": "46add2da7c3c679c",
	"integers-ii/integer-from-string": "41168ff581648060",
	"integers-ii/integer-to-string": "0efd061665969892",
	"integers-ii/base-16-literals": "7998b364aa78c45f",
	"integers-ii/base-16-strings": "bf2e6b98215f7d33",
	"integers-ii/underscores-in-literals": "e637e70928249d62",
	"interfaces/interface-declaration": "d0c6797790bed786",
	"interfaces/implementing-an-interface": "99e76f976a13b1f0",
	"interfaces/override-and-naming": "e264afc37b38f94b",
	"interfaces/interface-subtypes": "f5889bf307afd93b",
	"interfaces/multiple-implementations": "7935a3bb322e8d90",
	"interfaces-ii/default-methods": "e69145670816275a",
	"interfaces-ii/overriding-defaults": "dd0d2159dbe37ea6",
	"interfaces-ii/interface-extension": "b8edca72eb75eeb4",
	"interfaces-ii/static-methods": "2ec0a048f5e18d1d",
	"interfaces-ii/static-fields": "cc9cd3e1aa447141",
	"intro/welcome": "44136fa355b3678a",
	"intro/welcome-controls": "44136fa355b3678a",
	"intro/welcome-settings": "44136fa355b3678a",
	"intro/about-the-book": "80df1a4a586b03f3",
	"java-27-previews/release-cadence": "b5bfac3b7422f617",
	"java-27-previews/preview-features": "b0be8b5061d94a29",
	"java-27-previews/primitive-patterns": "9cf189e058996793",
	"java-27-previews/lazy-constants": "df0a0543fafe7fd0",
	"java-27-previews/structured-concurrency": "c3090c070be54987",
	"just/why-just": "771d3fb70dab3398",
	"just/recipes": "6a76abdf3e91b3c2",
	"just/dependencies": "d085ab8d1fb7ab91",
	"just/documenting-recipes": "a54f2753f983febd",
	"lambdas/functional-interfaces": "b925cc432ebd5751",
	"lambdas/lambda-expressions": "399306ae8172b682",
	"lambdas/arguments-and-return": "4d323cc5ab916822",
	"lambdas/built-in-functional-interfaces": "b84a8b644b02dfdc",
	"lambdas/method-references": "df321f5b7eb4106f",
	"lambdas/inference": "1a0225c430f75016",
	"lambdas/checked-exceptions": "e77dbb5f94a0a4b0",
	"loops/while": "ef18cce36cff3319",
	"loops/endless-loops-and-break": "83e5b60a10a7d529",
	"loops/continue": "7717abe5f95b2e4d",
	"loops/do-while": "b6886cc3a4c92fa5",
	"loops/nested-loops-and-labels": "15e74541a5816ffb",
	"loops/iteration": "1f35024e62de099d",
	"loops-ii/for-loops": "d326ff6a93584be4",
	"loops-ii/for-over-arrays": "2e5defd0f147b879",
	"loops-ii/drawing-triangles": "26aa3821698da951",
	"loops-ii/for-loop-details": "e3db088139def994",
	"loops-iii/for-each-loops": "012ec59b1c005baf",
	"loops-iii/arrays-and-var": "9be0be6d39e9cfae",
	"loops-iii/iterable-and-iterator": "7c243c42e78617ea",
	"loops-iii/arraylist-and-strings": "0ff996bb5101e54c",
	"loops-iii/concurrent-modifications": "365cd65ee82df0a8",
	"methods/why-methods": "c9e1936ec53dd170",
	"methods/method-declaration": "de06589b0df4d683",
	"methods/method-invocation": "e4c98f7cd38034fc",
	"methods/method-scope": "00f629c0a22a594e",
	"methods/main-is-a-method": "a3c471ac7b79352d",
	"modules/module-declaration": "b5e847c820ca5410",
	"modules/exports": "c89698b8bf110d89",
	"modules/requires": "7773123d011e5ce5",
	"modules/module-imports": "e1dcbca8b3b7eaa2",
	"modules/the-unnamed-module": "51de887b5bbb066e",
	"modules/multi-module-layout": "20f6acea4b5a5fdc",
	"multi-dimensional-arrays/grid-declaration": "2c75feaf0673c1d6",
	"multi-dimensional-arrays/grid-access": "cdd04b51ce52458c",
	"multi-dimensional-arrays/grid-with-size": "a26746b6ab56161e",
	"multi-dimensional-arrays/grid-populate": "495a37f3b92ee84e",
	"multi-dimensional-arrays/ragged-arrays": "cfce39fdcbf0b02a",
	"multi-file-programs/the-src-folder-and-main": "84b439c9273ce66d",
	"multi-file-programs/a-second-file": "ba99b5d75423d1eb",
	"multi-file-programs/file-names": "86109eac062ae8fa",
	"multi-file-programs/the-anonymous-main-class": "7e4fcaa9021bb360",
	"multi-file-programs/global-fields-revisited": "312843220e62a93c",
	"niche-numerics/byte": "7d5354d22cbf4a12",
	"niche-numerics/short": "1a39a33333099d9c",
	"niche-numerics/long": "cf9f30f54fe79504",
	"niche-numerics/unsigned": "ef73d7129f4e3368",
	"niche-numerics/float": "83a12b3591a437d3",
	"null/what-is-null": "dfd1603dacfc0e12",
	"null/null-absent-or-unknown": "f6e91ac6680b1c0f",
	"null/checking-for-null": "6dbec9d4b46f99a7",
	"null/null-pointer-exception": "7a5416af6dea8bd0",
	"object/everything-is-an-object": "bd443fd901b17276",
	"object/instanceof": "3266f0bf6ad61a0a",
	"object/override-tostring": "4c63863be72368b2",
	"object/override-annotation": "54c4d4e4bf4626db",
	"object/equals-and-hashcode": "57486337703698a3",
	"object/override-equals-and-hashcode": "23e3e48253fb68c7",
	"packages/package-declaration": "d1b080ba0f8b9a3a",
	"packages/package-visibility": "3fa6b6c06e7b9350",
	"packages/package-imports": "a1d02fefd5305bb5",
	"packages/default-package": "0397ccf70e166705",
	"packages/public-and-package-private": "6dcdbc057e97916c",
	"packages/subpackages-and-naming": "46b54b12f2a2ee21",
	"packaging/jar": "9c88e482b2fc61ba",
	"packaging/change-directory": "a1023e92b518a252",
	"packaging/jars-on-the-module-path": "80135f6e3a225d81",
	"packaging/main-class": "0f150177c62a6fa2",
	"packaging/libraries": "810af6a78f069257",
	"pattern-matching/instanceof-patterns": "f327566404427c61",
	"pattern-matching/switch-type-patterns": "e8909d4cbf3736f1",
	"pattern-matching/record-patterns": "1b7566383c387325",
	"pattern-matching/sealed-and-exhaustive": "533bf423bb946db0",
	"pattern-matching/unnamed-variables": "60994f724660498d",
	"project-ascii-art/about-ascii-art": "ae35cb122a72076d",
	"project-ascii-art/christmas-tree": "6bc3ea385c028199",
	"project-calorie-tracker/about-projects": "efe74ca60daf10e8",
	"project-calorie-tracker/calorie-tracker": "cd690270e2f1e4a8",
	"project-data-visualization/data-viz-problem": "5010a252d461188e",
	"project-data-visualization/data-viz-goal": "18a821c3ebe51cc5",
	"project-music-maker/music-maker": "dde35bdefbe8251b",
	"project-music-maker/music-maker-start": "afce2d13bec6dc19",
	"project-point-of-sale/point-of-sale": "d97d5e7cc87d9321",
	"project-point-of-sale/building-it-out": "cce4674f356ee925",
	"project-tic-tac-toe/tic-tac-toe": "c606a41d850686f3",
	"project-tic-tac-toe/extensions": "2b011695979de747",
	"records/record-declaration": "1652e95d716972eb",
	"records/component-accessors": "0a7f68ca5e3560d0",
	"records/record-printing-and-equality": "e03bc954a663ada3",
	"records/return-multiple-values": "af90f7c5dee38ff2",
	"recursion/calling-yourself": "b48f65c9c98635df",
	"recursion/base-case": "0c851d1d4bc5b7d2",
	"recursion/delegation": "0281b0e166b7be3f",
	"recursion/recursion-and-loops": "e9d5ecc870dbbb72",
	"recursion/accumulators": "8579dd87b84b29fb",
	"recursion/recurse-over-strings-and-arrays": "0de7832f5a64c46c",
	"reflection/class-objects": "1d9f1612041a47a6",
	"reflection/fields": "be57e08c7f0654a6",
	"reflection/read-and-write": "83364ae0798d58e1",
	"reflection/methods": "f91728df015a46ba",
	"reflection/invoke": "9bc7847df2faa0f1",
	"reflection/constructors": "65f8900d1b970bfa",
	"return-values/returning-a-value": "475210072627a224",
	"return-values/return-exits-early": "8d51f2173236afb3",
	"return-values/exhaustive-returns": "b3d64c04d8586834",
	"return-values/void-and-bare-return": "0b1177b741bd7132",
	"return-values/return-conversion": "41238514e789fee9",
	"return-values/unreachable-statements": "9677c07a5b9ba5b9",
	"sequenced-collections/first-and-last": "ca3b31496a39a1a8",
	"sequenced-collections/ends-and-reversed": "729fc62e129dc8a9",
	"sequenced-collections/sequenced-maps": "f1f0e2fbaf4aa8a7",
	"sequenced-collections/gatherers": "9bae2475c945d47f",
	"sequenced-collections/more-gatherers": "4a65c39f622182ff",
	"setup/install-java": "e7f4afde9be04b8d",
	"setup/the-terminal": "38a6b9247ab55610",
	"setup/run-java-programs": "59d95f911558e06c",
	"standard-input/prompting": "c001ef11e41d4e25",
	"standard-input/reading-numbers": "f7ed0ba7e73f837e",
	"standard-input-ii/reprompting": "3db62a44b9ae0591",
	"standard-input-ii/reprompting-with-try-catch": "75691635227b1d30",
	"standard-input-ii/enum-input": "36ba9f8637cf2826",
	"standard-input-ii/leniency": "46c411b4e3aa9f1f",
	"standard-input-ii/aggregating-data": "0d9b8a89a4551976",
	"static-fields/declaration-and-usage": "1bdc3a0c07cba503",
	"static-fields/initialization": "0fd9a2f010230eaf",
	"static-fields/constants-and-naming": "eb9a84fb44891abe",
	"static-fields/controversy": "f5685a56ab25fa28",
	"static-methods/declaration-and-usage": "b710a9b7005399db",
	"static-methods/scope": "e3a12f3f44efcd3c",
	"static-methods/math": "b723406349af1c20",
	"static-methods/factories": "924862a20ba67630",
	"streams/why-streams": "ff13f4d99e086664",
	"streams/creating-streams": "2828e829183c7f19",
	"streams/map": "439673a89fb120ed",
	"streams/filter": "19cb087d09f57f4f",
	"streams/terminal-operations": "f63fd95862f26416",
	"streams/collectors": "fbd02a6fc3e42718",
	"streams/purpose-of-streams": "53f66cd8db0c7b0a",
	"strings/string-literals": "ea30373e43807e03",
	"strings/string-escapes": "343a9505ee55c96d",
	"strings/concatenation": "fe29acaaf81546c1",
	"strings/string-equality": "3fd6a1fc359729ed",
	"strings/length-and-charat": "c89d94744e092e30",
	"strings-ii/changing-case": "aa8c113e00f4532a",
	"strings-ii/equals-ignore-case": "794563fa97d49934",
	"strings-ii/empty-and-blank": "36b8f17463ff2611",
	"strings-ii/strip": "97e0cea4c214daec",
	"switch/case-and-default": "6f100b72e2c0e08c",
	"switch/ints-and-omitted-default": "2e8859f6bef24bf9",
	"switch/enums-and-combining-cases": "bde1e69a53fb24df",
	"switch/null": "5b1c49b20491db8e",
	"switch/exhaustiveness": "5522554b549cff8f",
	"switch-ii/assigning-in-a-switch": "af9ecaddd13ffe68",
	"switch-ii/yield": "4463494952e05648",
	"switch-ii/omitted-yield": "98ee2356ba731bb8",
	"switch-ii/exhaustiveness": "bbdf91d2f9dd6061",
	"switch-ii/return-a-switch": "7934a63cdd4667d1",
	"switch-iii/c-style-switch": "1d5d7178b2bd31f9",
	"switch-iii/break": "b862bf04c7c1d2d3",
	"switch-iii/fallthrough": "f082df83b4c72ba6",
	"switch-iii/return-and-default": "b94329e78f51f40d",
	"switch-iii/enums-need-default": "12cf4ac1f875c0a2",
	"switch-iii/yield": "fd8be1fb7d253485",
	"time/instant": "40116b97553b2462",
	"time/duration": "958b18a7f66b7c9f",
	"time/local-date-and-time": "988d79cff90ac80a",
	"time/time-zones": "865ba6d948e5d7c0",
	"time/offset-date-time": "ffa9b54a095cfbfe",
	"time/date": "03912b518d5f7809",
	"variables/declaring-variables": "f6c59e8b5e50abbb",
	"variables/using-variables": "8a22cc3a5dc6879c",
	"variables/naming": "6dd1c5e8e1a2474a",
	"variables/reassignment": "931b28b0662cb8a4",
	"variables/delayed-assignment": "5ce06ab8b5ccf661",
	"variables/types": "27b28ab0943a845b",
	"variables/final-variables": "8e49df6bb7585b28",
	"variables/inferred-types": "87b78e926c204645",
	"virtual-threads/what-is-a-thread": "e95f579cad85ed2f",
	"virtual-threads/waiting-is-expensive": "2ebff30decd3a34e",
	"virtual-threads/virtual-threads": "e84f86de7bb8bd85",
	"virtual-threads/virtual-thread-executor": "bc39de1aa8d80743",
	"virtual-threads/when-to-use": "41787aa0f26c0fd7",
	"visibility/private-methods": "88c862a11be3add7",
	"visibility/private-fields": "eab941fe06866f17",
	"visibility/invariants": "80c435a5b2d9a4f0",
	"visibility/accessors": "53f88e46df7b69ea",
	"visibility/getters-and-setters": "fd03ac94504fa249",
	"what-now/where-to-go-next": "beee0f2e7bb166a1",
	"what-now/thank-you": "54f459016a77f707",
	"collections-ii/interface-family": "6625562cb2a89f3d",
	"collections-ii/list-implementations": "4c72546706d5f890",
	"collections-ii/set-implementations": "e02054174de67194",
	"collections-ii/map-implementations": "e40d379e7d2ec8ae",
	"collections-ii/good-keys": "dbbf34dbb9f56df6",
	"collections-ii/cheat-sheet": "0ed332642eccb004",
	"collections-iii/counting": "25397b252524e844",
	"collections-iii/grouping": "16b8f53508d43c84",
	"collections-iii/tree-navigation": "59bfd0289cd2b072",
	"collections-iii/queues-and-stacks": "5288550f8883cea0",
	"collections-iii/priority-queue": "9af9fd24236da5ef",
	"collections-iii/iteration-pitfalls": "fe9cdde06fc82679",
	"collections-iii/immutable-vs-unmodifiable": "cc908722158f09ae",
	"dsa-toolkit/arrays-class": "daf8f81b9354e69d",
	"dsa-toolkit/aslist-and-binary-search": "25352009849c658b",
	"dsa-toolkit/collections-class": "d71417403b12a7fd",
	"dsa-toolkit/comparators": "6d61bb2352b6652a",
	"dsa-toolkit/interval-comparators": "c04751bac3cce40f",
	"dsa-toolkit/descending-primitives": "014ca32be614d8f9",
	"dsa-toolkit/string-builder": "5c21db19b18658ab",
	"dsa-toolkit/chars-and-counts": "0fa9b11994aa877e",
	"dsa-pitfalls/fast-io": "ff7ac2409f29f51a",
	"dsa-pitfalls/integer-overflow": "65826d52c0e131fe",
	"dsa-pitfalls/overflow-traps": "2b7cbbc3d4673de2",
	"dsa-pitfalls/boxed-equality": "0b1915bf1166cfe9",
	"dsa-pitfalls/modulo": "41025f8ca1171f46",
	"dsa-pitfalls/recursion-depth": "cd36cf68333367a7",
	"dsa-pitfalls/bit-operators": "81cd3fb88f1a783e",
	"dsa-pitfalls/bit-tricks": "ddb73d6f9d3daea5",
	"dsa-patterns/two-pointers": "3d45be8b1b42e396",
	"dsa-patterns/read-write-pointers": "ac401eadf4578c24",
	"dsa-patterns/variable-window": "ecb6369c3ade6f6d",
	"dsa-patterns/fixed-window": "a8600ccf42ed7fbb",
	"dsa-patterns/prefix-sums": "b08237d78e86da4c",
	"dsa-patterns/subarray-sum-k": "25421ec6a511ce2d",
	"dsa-patterns/monotonic-stack": "31a70ea654f79c3f",
	"dsa-search/classic-binary-search": "53639e8dea6a7033",
	"dsa-search/lower-bound": "0deeb29323f045f8",
	"dsa-search/search-the-answer": "47fcb4978cd1ef46",
	"dsa-search/hash-lookups": "e573d54dd9892159",
	"dsa-search/seen-set": "d1d9f949809804d9",
	"dsa-search/top-k": "60387d87b1949ef9",
	"dsa-graphs/graph-representation": "98a82483616d1d7e",
	"dsa-graphs/bfs-shortest-path": "4a1f87c9e55f08d1",
	"dsa-graphs/dfs-islands": "ff65cf7f7d0239e0",
	"dsa-graphs/dfs-iterative-components": "8071964e1012fed7",
	"dsa-graphs/binary-trees": "67e8ff3f6ca5c761",
	"dsa-graphs/level-order": "3294e10a6f190be7",
	"dsa-graphs/topological-sort": "aa338407202c7cd4",
	"dsa-graphs/dijkstra": "cbec96197c504459",
	"dsa-graphs/union-find": "d099b9c1dea6af70",
	"dynamic-programming/what-is-dp": "c2f264785ca4dd47",
	"dynamic-programming/memoization": "0c82e4ec81aee4b8",
	"dynamic-programming/tabulation": "74b43192f770e326",
	"dynamic-programming/house-robber": "cbc1245cd35fe635",
	"dynamic-programming/lcs-2d": "dcb7794210ddb5b1",
	"dynamic-programming/knapsack-2d": "74361ec8920a408f",
	"dynamic-programming/knapsack-1d": "e52efc26d880f6c7",
	"dynamic-programming/dp-recipe": "eea938966613ae0a",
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
