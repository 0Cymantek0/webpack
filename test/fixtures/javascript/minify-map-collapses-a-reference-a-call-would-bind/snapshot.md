## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,18] )[18,19] {[20,21] var[23,26] name[27,31] =[32,33] name[34,38] .[38,39] name[39,42] ;[42,43] return[45,51] name[52,56] ([56,57] string[57,69|58,68]="CALL_TOKEN" )[69,70] ;[70,71] }[72,73] name[74,81] .[81,82] name[82,85] ([85,86] name[86,90] ([90,91] {[91,92] name[93,96] :[96,97] name[98,104] }[105,106] )[106,107] ,[107,108] name[109,113] ([113,114] {[114,115] name[116,119] :[119,120] name[121,127] }[128,129] )[129,130] )[130,131] ;[131,132] end=133
```

## parses: tree

```
Program[0,133] sourceType="module"
  body[0]: FunctionDeclaration[0,73]
    id: Identifier[9,13] name="main"
    params: Identifier[14,18] name="item"
    body: BlockStatement[20,73]
      body[0]: VariableDeclaration[23,43] kind="var"
        declarations: VariableDeclarator[27,42]
          id: Identifier[27,31] name="read"
          init: MemberExpression[34,42]
            object: Identifier[34,38] name="item"
            property: Identifier[39,42] name="foo"
      body[1]: ReturnStatement[45,71]
        argument: CallExpression[52,70]
          callee: Identifier[52,56] name="read"
          arguments: Literal[57,69] value="CALL_TOKEN" raw="\"CALL_TOKEN\""
  body[1]: ExpressionStatement[74,132]
    expression: CallExpression[74,131]
      callee: MemberExpression[74,85]
        object: Identifier[74,81] name="console"
        property: Identifier[82,85] name="log"
      arguments[0]: CallExpression[86,107]
        callee: Identifier[86,90] name="main"
        arguments: ObjectExpression[91,106]
          properties: Property[93,104] kind="init"
            key: Identifier[93,96] name="foo"
            value: Identifier[98,104] name="String"
      arguments[1]: CallExpression[109,130]
        callee: Identifier[109,113] name="main"
        arguments: ObjectExpression[114,129]
          properties: Property[116,127] kind="init"
            key: Identifier[116,119] name="foo"
            value: Identifier[121,127] name="Number"
```

## prints {"mode":"beautify"}: code

```
function main(item) {
  var read = item.foo;
  return read("CALL_TOKEN");
}
console.log(main({ foo: String }), main({ foo: Number }));
```

## prints {"mode":"minify"}: code

```
function main(item){var read=item.foo;return read("CALL_TOKEN")}console.log(main({foo:String}),main({foo:Number}));
```

## prints {"mode":"copy"}: code

```
function main(item) {
	var read = item.foo;
	return read("CALL_TOKEN");
}
console.log(main({ foo: String }), main({ foo: Number }));

```
