## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] )[20,21] {[22,23] name[25,32] .[32,33] name[33,36] ([36,37] name[37,42] )[42,43] ;[43,44] return[46,52] name[53,58] ;[58,59] }[60,61] function[62,70] name[71,78] ([78,79] name[79,80] )[80,81] {[82,83] name[85,86] =[87,88] ([89,90] name[90,95] ([95,96] string[96,108|97,107]="STEP_TOKEN" )[108,109] ,[109,110] string[111,123|112,122]="KEPT_TOKEN" )[123,124] ;[124,125] return[127,133] [[134,135] name[135,136] ][136,137] ;[137,138] }[139,140] name[141,148] .[148,149] name[149,152] ([152,153] name[153,160] ([160,161] num[161,162] )[162,163] ,[163,164] name[165,172] ([172,173] num[173,174] )[174,175] )[175,176] ;[176,177] end=178
```

## parses: tree

```
Program[0,178] sourceType="module"
  body[0]: FunctionDeclaration[0,61]
    id: Identifier[9,14] name="track"
    params: Identifier[15,20] name="value"
    body: BlockStatement[22,61]
      body[0]: ExpressionStatement[25,44]
        expression: CallExpression[25,43]
          callee: MemberExpression[25,36]
            object: Identifier[25,32] name="console"
            property: Identifier[33,36] name="log"
          arguments: Identifier[37,42] name="value"
      body[1]: ReturnStatement[46,59]
        argument: Identifier[53,58] name="value"
  body[1]: FunctionDeclaration[62,140]
    id: Identifier[71,78] name="element"
    params: Identifier[79,80] name="x"
    body: BlockStatement[82,140]
      body[0]: ExpressionStatement[85,125]
        expression: AssignmentExpression[85,124] operator="="
          left: Identifier[85,86] name="x"
          right: SequenceExpression[90,123]
            expressions[0]: CallExpression[90,109]
              callee: Identifier[90,95] name="track"
              arguments: Literal[96,108] value="STEP_TOKEN" raw="\"STEP_TOKEN\""
            expressions[1]: Literal[111,123] value="KEPT_TOKEN" raw="\"KEPT_TOKEN\""
      body[1]: ReturnStatement[127,138]
        argument: ArrayExpression[134,137]
          elements: Identifier[135,136] name="x"
  body[2]: ExpressionStatement[141,177]
    expression: CallExpression[141,176]
      callee: MemberExpression[141,152]
        object: Identifier[141,148] name="console"
        property: Identifier[149,152] name="log"
      arguments[0]: CallExpression[153,163]
        callee: Identifier[153,160] name="element"
        arguments: Literal[161,162] value=1 raw="1"
      arguments[1]: CallExpression[165,175]
        callee: Identifier[165,172] name="element"
        arguments: Literal[173,174] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function track(value) {
  console.log(value);
  return value;
}
function element(x) {
  x = (track("STEP_TOKEN"), "KEPT_TOKEN");
  return [x];
}
console.log(element(1), element(2));
```

## prints {"mode":"minify"}: code

```
function track(value){console.log(value);return value}function element(x){x=(track("STEP_TOKEN"),"KEPT_TOKEN");return[x]}console.log(element(1),element(2));
```

## prints {"mode":"copy"}: code

```
function track(value) {
	console.log(value);
	return value;
}
function element(x) {
	x = (track("STEP_TOKEN"), "KEPT_TOKEN");
	return [x];
}
console.log(element(1), element(2));

```
