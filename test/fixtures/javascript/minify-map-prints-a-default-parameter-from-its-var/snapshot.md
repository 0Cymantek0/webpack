## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] function[19,27] name[28,33] ([33,34] name[34,38] )[38,39] {[40,41] var[44,47] name[48,55] =[56,57] name[61,70] .[70,71] name[71,77] </>/<=/>=[78,79] num[80,81] &&[82,84] name[85,94] [[94,95] num[95,96] ][96,97] ==/!=/===/!==[98,101] void[102,106] num[107,108] ?[113,114] name[115,124] [[124,125] num[125,126] ][126,127] :[132,133] string[134,149|135,148]="DEFAULT_TOKEN" ;[149,150] return[153,159] name[160,164] +/-[165,166] string[167,171|168,170]=": " +/-[172,173] name[174,181] ;[181,182] }[184,185] name[187,194] .[194,195] name[195,198] ([198,199] name[199,204] ([204,205] string[205,210|206,209]="Ada" ,[210,211] string[212,225|213,224]="HELLO_TOKEN" )[225,226] ,[226,227] name[228,233] ([233,234] string[234,241|235,240]="Grace" )[241,242] )[242,243] ;[243,244] }[245,246] name[247,251] ([251,252] )[252,253] ;[253,254] end=255
```

## parses: tree

```
Program[0,255] sourceType="module"
  body[0]: FunctionDeclaration[0,246]
    id: Identifier[9,13] name="main"
    body: BlockStatement[16,246]
      body[0]: FunctionDeclaration[19,185]
        id: Identifier[28,33] name="greet"
        params: Identifier[34,38] name="name"
        body: BlockStatement[40,185]
          body[0]: VariableDeclaration[44,150] kind="var"
            declarations: VariableDeclarator[48,149]
              id: Identifier[48,55] name="message"
              init: ConditionalExpression[61,149]
                test: LogicalExpression[61,108] operator="&&"
                  left: BinaryExpression[61,81] operator=">"
                    left: MemberExpression[61,77]
                      object: Identifier[61,70] name="arguments"
                      property: Identifier[71,77] name="length"
                    right: Literal[80,81] value=1 raw="1"
                  right: BinaryExpression[85,108] operator="!=="
                    left: MemberExpression[85,97] computed
                      object: Identifier[85,94] name="arguments"
                      property: Literal[95,96] value=1 raw="1"
                    right: UnaryExpression[102,108] prefix operator="void"
                      argument: Literal[107,108] value=0 raw="0"
                consequent: MemberExpression[115,127] computed
                  object: Identifier[115,124] name="arguments"
                  property: Literal[125,126] value=1 raw="1"
                alternate: Literal[134,149] value="DEFAULT_TOKEN" raw="\"DEFAULT_TOKEN\""
          body[1]: ReturnStatement[153,182]
            argument: BinaryExpression[160,181] operator="+"
              left: BinaryExpression[160,171] operator="+"
                left: Identifier[160,164] name="name"
                right: Literal[167,171] value=": " raw="\": \""
              right: Identifier[174,181] name="message"
      body[1]: ExpressionStatement[187,244]
        expression: CallExpression[187,243]
          callee: MemberExpression[187,198]
            object: Identifier[187,194] name="console"
            property: Identifier[195,198] name="log"
          arguments[0]: CallExpression[199,226]
            callee: Identifier[199,204] name="greet"
            arguments[0]: Literal[205,210] value="Ada" raw="\"Ada\""
            arguments[1]: Literal[212,225] value="HELLO_TOKEN" raw="\"HELLO_TOKEN\""
          arguments[1]: CallExpression[228,242]
            callee: Identifier[228,233] name="greet"
            arguments: Literal[234,241] value="Grace" raw="\"Grace\""
  body[1]: ExpressionStatement[247,254]
    expression: CallExpression[247,253]
      callee: Identifier[247,251] name="main"
```

## prints {"mode":"beautify"}: code

```
function main() {
  function greet(name) {
    var message =
      arguments.length > 1 && arguments[1] !== void 0 ? arguments[
        1
      ] : "DEFAULT_TOKEN";
    return name + ": " + message;
  }
  console.log(greet("Ada", "HELLO_TOKEN"), greet("Grace"));
}
main();
```

## prints {"mode":"minify"}: code

```
function main(){function greet(name){var message=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"DEFAULT_TOKEN";return name+": "+message}console.log(greet("Ada","HELLO_TOKEN"),greet("Grace"))}main();
```

## prints {"mode":"copy"}: code

```
function main() {
	function greet(name) {
		var message =
			arguments.length > 1 && arguments[1] !== void 0
				? arguments[1]
				: "DEFAULT_TOKEN";
		return name + ": " + message;
	}
	console.log(greet("Ada", "HELLO_TOKEN"), greet("Grace"));
}
main();

```
