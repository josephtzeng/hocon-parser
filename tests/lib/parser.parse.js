var parse   = include ("lib/parser");


test.func (parse)
    .should ("return %1:j if the option is %0:j")
    .given ({ text: "null", builder: "value" })
    .returns (null)

    .given ({ text: "3", builder: "value" })
    .returns (3)

    .given ({ text: "{ a: 3 }" })
    .returns ({ a: 3 })

    .given ({ text: "{ a: 4, __proto__: { polluted: \"yes\" } }" })
    .returns ({ a: 4 })
    .expecting ("the Object prototype is NOT polluted", () => ({}).polluted != "yes")

    .given ({ text: "x { __proto__ { polluted: \"yes\" } }" })
    .returns ({ x: {} })
    .expecting ("the Object prototype is NOT polluted", () => ({}).polluted != "yes")

    .given ({ text: `
        b =  { k = 1 }
        a = \${b} { __proto__: { polluted: "yes" } }
    `})
    .returns ({ a: { k: 1 }, b: { k: 1 } })
    .expecting ("the Object prototype is NOT polluted", () => ({}).polluted != "yes")

    .given ({ text: `a = { k = 1 } { "__proto__" { polluted = yes } }` })
    .returns ({ a: { k: 1 } })
    .expecting ("the Object prototype is NOT polluted", () => ({}).polluted != "yes")
;
