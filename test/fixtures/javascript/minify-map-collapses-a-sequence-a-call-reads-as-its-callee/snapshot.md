## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,18] )[18,19] {[20,21] var[23,26] name[27,31] ;[31,32] name[34,38] =[39,40] ([41,42] num[42,43] ,[43,44] name[45,49] .[49,50] name[50,53] )[53,54] ;[54,55] return[57,63] name[64,68] ([68,69] string[69,81|70,80]="CALL_TOKEN" )[81,82] ;[82,83] }[84,85] name[86,93] .[93,94] name[94,97] ([97,98] name[98,102] ([102,103] {[103,104] name[105,108] :[108,109] name[110,116] }[117,118] )[118,119] ,[119,120] name[121,125] ([125,126] {[126,127] name[128,131] :[131,132] name[133,139] }[140,141] )[141,142] )[142,143] ;[143,144] end=145
```

## parses: tree

```
Program[0,145] sourceType="module"
  body[0]: FunctionDeclaration[0,85]
    id: Identifier[9,13] name="main"
    params: Identifier[14,18] name="item"
    body: BlockStatement[20,85]
      body[0]: VariableDeclaration[23,32] kind="var"
        declarations: VariableDeclarator[27,31]
          id: Identifier[27,31] name="read"
      body[1]: ExpressionStatement[34,55]
        expression: AssignmentExpression[34,54] operator="="
          left: Identifier[34,38] name="read"
          right: SequenceExpression[42,53]
            expressions[0]: Literal[42,43] value=0 raw="0"
            expressions[1]: MemberExpression[45,53]
              object: Identifier[45,49] name="item"
              property: Identifier[50,53] name="foo"
      body[2]: ReturnStatement[57,83]
        argument: CallExpression[64,82]
          callee: Identifier[64,68] name="read"
          arguments: Literal[69,81] value="CALL_TOKEN" raw="\"CALL_TOKEN\""
  body[1]: ExpressionStatement[86,144]
    expression: CallExpression[86,143]
      callee: MemberExpression[86,97]
        object: Identifier[86,93] name="console"
        property: Identifier[94,97] name="log"
      arguments[0]: CallExpression[98,119]
        callee: Identifier[98,102] name="main"
        arguments: ObjectExpression[103,118]
          properties: Property[105,116] kind="init"
            key: Identifier[105,108] name="foo"
            value: Identifier[110,116] name="String"
      arguments[1]: CallExpression[121,142]
        callee: Identifier[121,125] name="main"
        arguments: ObjectExpression[126,141]
          properties: Property[128,139] kind="init"
            key: Identifier[128,131] name="foo"
            value: Identifier[133,139] name="Number"
```

## prints {"mode":"beautify"}: code

```
function main(item) {
  var read;
  read = (0, item.foo);
  return read("CALL_TOKEN");
}
console.log(main({ foo: String }), main({ foo: Number }));
```

## prints {"mode":"minify"}: code

```
function main(item){var read;read=(0,item.foo);return read("CALL_TOKEN")}console.log(main({foo:String}),main({foo:Number}));
```

## prints {"mode":"copy"}: code

```
function main(item) {
	var read;
	read = (0, item.foo);
	return read("CALL_TOKEN");
}
console.log(main({ foo: String }), main({ foo: Number }));

```
