function add (x /* a */, y /* b */)
{
    return x + y;
}


function hasProp (prop /* comment... */)
{
    return prop in this;
}

const OBJ =
{
    concat: function (a, b)
    {
        return a + "" + b;
    }
};


test.func (_.paramNames)
    .should ("return an empty array if the input is not a function or a function expression")
    .given ("a = b")
    .returns ([])
;


test.func (_.paramNames)
    .should ("extract parameter names %1:j from function %0:s")

    .given (add)
    .returns (["x", "y"])

    .given (OBJ.concat)
    .returns (["a", "b"])

    .given (hasProp)
    .returns (["prop"])

    .given ("function foo() {}")
    .returns ([])

    .given ("x => x * 2")
    .returns (["x"])

    .given ('const fn = function (a, b) {}')
    .returns (["a", "b"])

    .given ('function foo (a = { x: 1 }, b = [1, 2], c = () => {}) {}')
    .returns (["a", "b", "c"])

    .given (`function foo(a, b = 1, c = "hello") {}`)
    .returns (["a", "b", "c"])

    .given ("(x, y) => x + y")
    .returns (["x", "y"])

    .given ("async (id, options = {}) => {}")
    .returns (["id", "options"])

    .given (`
        function test(
            /* leading comment */ a,
            b = 10, // trailing comment
        ) {}
    `)
    .returns (["a", "b"])

    .given (`
        async function* /* block /* /* */ fetchItems(
            // line comment with /* and */
            url,
            retries = 3
        ) {
            yield url;
        }
    `)
    .returns (["url", "retries"])

    .given ("(a = helperFn(1, 2), b = (inner) => inner + 1, re = /[/*]+/g) => [a, b, re]")
    .returns (["a", "b", "re"])
;

test.func (_.paramNames)
    .should ("throw if the function uses rest parameters or object/array destructuring: %0:s")

    .given (`function foo(a, ...rest) {}`)
    .given (`function foo({ name, age }) {}`)
    .given (`
      function configure(
        { host, port: serverPort = 8080, ...restOpts },
        [first, , [second, ...restItems] = []],
        ...tailArgs
      ) {}
    `)
    .throws (/not supported.$/)
;
