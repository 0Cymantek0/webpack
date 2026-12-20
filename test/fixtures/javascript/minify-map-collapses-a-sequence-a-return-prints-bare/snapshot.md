## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] name[19,22] name[23,27] ;[27,28] const[30,35] name[36,40] =[41,42] ([43,44] name[44,48] =[49,50] name[51,56] ([56,57] string[57,69|58,68]="STEP_TOKEN" )[69,70] ,[70,71] string[72,84|73,83]="KEPT_TOKEN" )[84,85] ;[85,86] return[88,94] name[95,99] ;[99,100] }[101,102] function[103,111] name[112,117] ([117,118] name[118,122] )[122,123] {[124,125] return[127,133] name[134,138] .[138,139] name[139,145] ;[145,146] }[147,148] name[149,156] .[156,157] name[157,160] ([160,161] name[161,165] ([165,166] )[166,167] )[167,168] ;[168,169] end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body[0]: FunctionDeclaration[0,102]
    id: Identifier[9,13] name="main"
    body: BlockStatement[16,102]
      body[0]: VariableDeclaration[19,28] kind="let"
        declarations: VariableDeclarator[23,27]
          id: Identifier[23,27] name="step"
      body[1]: VariableDeclaration[30,86] kind="const"
        declarations: VariableDeclarator[36,85]
          id: Identifier[36,40] name="kept"
          init: SequenceExpression[44,84]
            expressions[0]: AssignmentExpression[44,70] operator="="
              left: Identifier[44,48] name="step"
              right: CallExpression[51,70]
                callee: Identifier[51,56] name="track"
                arguments: Literal[57,69] value="STEP_TOKEN" raw="\"STEP_TOKEN\""
            expressions[1]: Literal[72,84] value="KEPT_TOKEN" raw="\"KEPT_TOKEN\""
      body[2]: ReturnStatement[88,100]
        argument: Identifier[95,99] name="kept"
  body[1]: FunctionDeclaration[103,148]
    id: Identifier[112,117] name="track"
    params: Identifier[118,122] name="name"
    body: BlockStatement[124,148]
      body: ReturnStatement[127,146]
        argument: MemberExpression[134,145]
          object: Identifier[134,138] name="name"
          property: Identifier[139,145] name="length"
  body[2]: ExpressionStatement[149,169]
    expression: CallExpression[149,168]
      callee: MemberExpression[149,160]
        object: Identifier[149,156] name="console"
        property: Identifier[157,160] name="log"
      arguments: CallExpression[161,167]
        callee: Identifier[161,165] name="main"
```

## prints {"mode":"beautify"}: code

```
function main() {
  let step;
  const kept = (step = track("STEP_TOKEN"), "KEPT_TOKEN");
  return kept;
}
function track(name) {
  return name.length;
}
console.log(main());
```

## prints {"mode":"minify"}: code

```
function main(){let step;const kept=(step=track("STEP_TOKEN"),"KEPT_TOKEN");return kept}function track(name){return name.length}console.log(main());
```

## prints {"mode":"copy"}: code

```
function main() {
	let step;
	const kept = (step = track("STEP_TOKEN"), "KEPT_TOKEN");
	return kept;
}
function track(name) {
	return name.length;
}
console.log(main());

```
