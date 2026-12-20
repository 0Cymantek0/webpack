## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,18] )[18,19] {[20,21] var[23,26] name[27,30] =[31,32] ([33,34] function[34,42] ([43,44] name[44,49] )[49,50] {[51,52] return[55,61] name[62,67] .[67,68] name[68,69] +/-[70,71] name[72,77] .[77,78] name[78,79] ;[79,80] }[82,83] )[83,84] ([84,85] name[85,89] ([89,90] string[90,101|91,100]="ARG_TOKEN" )[101,102] )[102,103] ;[103,104] return[106,112] [[113,114] name[114,117] ,[117,118] name[119,122] ][122,123] ;[123,124] }[125,126] name[127,134] .[134,135] name[135,138] ([138,139] name[139,143] ([143,144] name[144,148] )[148,149] ,[149,150] name[151,155] ([155,156] name[156,160] )[160,161] )[161,162] ;[162,163] function[164,172] name[173,177] ([177,178] name[178,182] )[182,183] {[184,185] return[187,193] {[194,195] name[196,197] :[197,198] name[199,203] .[203,204] name[204,210] ,[210,211] name[212,213] :[213,214] num[215,216] }[217,218] ;[218,219] }[220,221] end=222
```

## parses: tree

```
Program[0,222] sourceType="module"
  body[0]: FunctionDeclaration[0,126]
    id: Identifier[9,13] name="main"
    params: Identifier[14,18] name="read"
    body: BlockStatement[20,126]
      body[0]: VariableDeclaration[23,104] kind="var"
        declarations: VariableDeclarator[27,103]
          id: Identifier[27,30] name="sum"
          init: CallExpression[33,103]
            callee: FunctionExpression[34,83]
              params: Identifier[44,49] name="value"
              body: BlockStatement[51,83]
                body: ReturnStatement[55,80]
                  argument: BinaryExpression[62,79] operator="+"
                    left: MemberExpression[62,69]
                      object: Identifier[62,67] name="value"
                      property: Identifier[68,69] name="x"
                    right: MemberExpression[72,79]
                      object: Identifier[72,77] name="value"
                      property: Identifier[78,79] name="y"
            arguments: CallExpression[85,102]
              callee: Identifier[85,89] name="read"
              arguments: Literal[90,101] value="ARG_TOKEN" raw="\"ARG_TOKEN\""
      body[1]: ReturnStatement[106,124]
        argument: ArrayExpression[113,123]
          elements[0]: Identifier[114,117] name="sum"
          elements[1]: Identifier[119,122] name="sum"
  body[1]: ExpressionStatement[127,163]
    expression: CallExpression[127,162]
      callee: MemberExpression[127,138]
        object: Identifier[127,134] name="console"
        property: Identifier[135,138] name="log"
      arguments[0]: CallExpression[139,149]
        callee: Identifier[139,143] name="main"
        arguments: Identifier[144,148] name="make"
      arguments[1]: CallExpression[151,161]
        callee: Identifier[151,155] name="main"
        arguments: Identifier[156,160] name="make"
  body[2]: FunctionDeclaration[164,221]
    id: Identifier[173,177] name="make"
    params: Identifier[178,182] name="name"
    body: BlockStatement[184,221]
      body: ReturnStatement[187,219]
        argument: ObjectExpression[194,218]
          properties[0]: Property[196,210] kind="init"
            key: Identifier[196,197] name="x"
            value: MemberExpression[199,210]
              object: Identifier[199,203] name="name"
              property: Identifier[204,210] name="length"
          properties[1]: Property[212,216] kind="init"
            key: Identifier[212,213] name="y"
            value: Literal[215,216] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function main(read) {
  var sum =
    function (value) {
      return value.x + value.y;
    }(read("ARG_TOKEN"));
  return [sum, sum];
}
console.log(main(make), main(make));
function make(name) {
  return { x: name.length, y: 2 };
}
```

## prints {"mode":"minify"}: code

```
function main(read){var sum=function(value){return value.x+value.y}(read("ARG_TOKEN"));return[sum,sum]}console.log(main(make),main(make));function make(name){return{x:name.length,y:2}}
```

## prints {"mode":"copy"}: code

```
function main(read) {
	var sum = (function (value) {
		return value.x + value.y;
	})(read("ARG_TOKEN"));
	return [sum, sum];
}
console.log(main(make), main(make));
function make(name) {
	return { x: name.length, y: 2 };
}

```
