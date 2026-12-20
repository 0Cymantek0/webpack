## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] function[19,27] name[28,32] ([32,33] )[33,34] {[35,36] name[39,46] .[46,47] name[47,50] ([50,51] string[51,63|52,62]="STEP_TOKEN" )[63,64] ;[64,65] return[68,74] string[75,87|76,86]="KEPT_TOKEN" ;[87,88] }[90,91] var[93,96] name[97,101] =[102,103] name[104,108] ([108,109] )[109,110] ;[110,111] return[113,119] [[120,121] name[121,125] ][125,126] ;[126,127] }[128,129] name[130,137] .[137,138] name[138,141] ([141,142] name[142,146] ([146,147] )[147,148] )[148,149] ;[149,150] end=151
```

## parses: tree

```
Program[0,151] sourceType="module"
  body[0]: FunctionDeclaration[0,129]
    id: Identifier[9,13] name="main"
    body: BlockStatement[16,129]
      body[0]: FunctionDeclaration[19,91]
        id: Identifier[28,32] name="next"
        body: BlockStatement[35,91]
          body[0]: ExpressionStatement[39,65]
            expression: CallExpression[39,64]
              callee: MemberExpression[39,50]
                object: Identifier[39,46] name="console"
                property: Identifier[47,50] name="log"
              arguments: Literal[51,63] value="STEP_TOKEN" raw="\"STEP_TOKEN\""
          body[1]: ReturnStatement[68,88]
            argument: Literal[75,87] value="KEPT_TOKEN" raw="\"KEPT_TOKEN\""
      body[1]: VariableDeclaration[93,111] kind="var"
        declarations: VariableDeclarator[97,110]
          id: Identifier[97,101] name="item"
          init: CallExpression[104,110]
            callee: Identifier[104,108] name="next"
      body[2]: ReturnStatement[113,127]
        argument: ArrayExpression[120,126]
          elements: Identifier[121,125] name="item"
  body[1]: ExpressionStatement[130,150]
    expression: CallExpression[130,149]
      callee: MemberExpression[130,141]
        object: Identifier[130,137] name="console"
        property: Identifier[138,141] name="log"
      arguments: CallExpression[142,148]
        callee: Identifier[142,146] name="main"
```

## prints {"mode":"beautify"}: code

```
function main() {
  function next() {
    console.log("STEP_TOKEN");
    return "KEPT_TOKEN";
  }
  var item = next();
  return [item];
}
console.log(main());
```

## prints {"mode":"minify"}: code

```
function main(){function next(){console.log("STEP_TOKEN");return"KEPT_TOKEN"}var item=next();return[item]}console.log(main());
```

## prints {"mode":"copy"}: code

```
function main() {
	function next() {
		console.log("STEP_TOKEN");
		return "KEPT_TOKEN";
	}
	var item = next();
	return [item];
}
console.log(main());

```
