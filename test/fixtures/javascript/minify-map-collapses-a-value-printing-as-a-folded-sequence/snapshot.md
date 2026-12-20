## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] const[19,24] name[25,31] =[32,33] true[34,38] ?[39,40] ([41,42] name[42,47] ([47,48] string[48,60|49,59]="STEP_TOKEN" )[60,61] ,[61,62] string[63,75|64,74]="KEPT_TOKEN" )[75,76] :[77,78] string[79,92|80,91]="OTHER_TOKEN" ;[92,93] name[95,102] .[102,103] name[103,106] ([106,107] name[107,113] )[113,114] ;[114,115] }[116,117] function[118,126] name[127,132] ([132,133] name[133,137] )[137,138] {[139,140] return[142,148] name[149,153] .[153,154] name[154,160] ;[160,161] }[162,163] name[164,168] ([168,169] )[169,170] ;[170,171] end=172
```

## parses: tree

```
Program[0,172] sourceType="module"
  body[0]: FunctionDeclaration[0,117]
    id: Identifier[9,13] name="main"
    body: BlockStatement[16,117]
      body[0]: VariableDeclaration[19,93] kind="const"
        declarations: VariableDeclarator[25,92]
          id: Identifier[25,31] name="always"
          init: ConditionalExpression[34,92]
            test: Literal[34,38] value=true raw="true"
            consequent: SequenceExpression[42,75]
              expressions[0]: CallExpression[42,61]
                callee: Identifier[42,47] name="track"
                arguments: Literal[48,60] value="STEP_TOKEN" raw="\"STEP_TOKEN\""
              expressions[1]: Literal[63,75] value="KEPT_TOKEN" raw="\"KEPT_TOKEN\""
            alternate: Literal[79,92] value="OTHER_TOKEN" raw="\"OTHER_TOKEN\""
      body[1]: ExpressionStatement[95,115]
        expression: CallExpression[95,114]
          callee: MemberExpression[95,106]
            object: Identifier[95,102] name="console"
            property: Identifier[103,106] name="log"
          arguments: Identifier[107,113] name="always"
  body[1]: FunctionDeclaration[118,163]
    id: Identifier[127,132] name="track"
    params: Identifier[133,137] name="name"
    body: BlockStatement[139,163]
      body: ReturnStatement[142,161]
        argument: MemberExpression[149,160]
          object: Identifier[149,153] name="name"
          property: Identifier[154,160] name="length"
  body[2]: ExpressionStatement[164,171]
    expression: CallExpression[164,170]
      callee: Identifier[164,168] name="main"
```

## prints {"mode":"beautify"}: code

```
function main() {
  const always = true ? (track("STEP_TOKEN"), "KEPT_TOKEN") : "OTHER_TOKEN";
  console.log(always);
}
function track(name) {
  return name.length;
}
main();
```

## prints {"mode":"minify"}: code

```
function main(){const always=true?(track("STEP_TOKEN"),"KEPT_TOKEN"):"OTHER_TOKEN";console.log(always)}function track(name){return name.length}main();
```

## prints {"mode":"copy"}: code

```
function main() {
	const always = true ? (track("STEP_TOKEN"), "KEPT_TOKEN") : "OTHER_TOKEN";
	console.log(always);
}
function track(name) {
	return name.length;
}
main();

```
