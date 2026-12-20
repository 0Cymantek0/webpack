## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] )[18,19] {[20,21] name[23,30] .[30,31] name[31,34] ([34,35] name[35,40] )[40,41] ;[41,42] return[44,50] name[51,56] ;[56,57] }[58,59] function[60,68] name[69,73] ([73,74] name[74,80] )[80,81] {[82,83] var[85,88] name[89,90] =[91,92] ([93,94] num[94,95] ,[95,96] typeof[97,103] name[104,110] )[110,111] ;[111,112] return[114,120] name[121,124] ([124,125] name[125,126] +/-[127,128] string[129,141|130,140]="KEPT_TOKEN" )[141,142] ;[142,143] }[144,145] name[146,153] .[153,154] name[154,157] ([157,158] name[158,162] ([162,163] {[163,164] }[164,165] )[165,166] ,[166,167] name[168,171] ([171,172] string[172,185|173,184]="AGAIN_TOKEN" )[185,186] )[186,187] ;[187,188] end=189
```

## parses: tree

```
Program[0,189] sourceType="module"
  body[0]: FunctionDeclaration[0,59]
    id: Identifier[9,12] name="use"
    params: Identifier[13,18] name="value"
    body: BlockStatement[20,59]
      body[0]: ExpressionStatement[23,42]
        expression: CallExpression[23,41]
          callee: MemberExpression[23,34]
            object: Identifier[23,30] name="console"
            property: Identifier[31,34] name="log"
          arguments: Identifier[35,40] name="value"
      body[1]: ReturnStatement[44,57]
        argument: Identifier[51,56] name="value"
  body[1]: FunctionDeclaration[60,145]
    id: Identifier[69,73] name="main"
    params: Identifier[74,80] name="helper"
    body: BlockStatement[82,145]
      body[0]: VariableDeclaration[85,112] kind="var"
        declarations: VariableDeclarator[89,111]
          id: Identifier[89,90] name="x"
          init: SequenceExpression[94,110]
            expressions[0]: Literal[94,95] value=0 raw="0"
            expressions[1]: UnaryExpression[97,110] prefix operator="typeof"
              argument: Identifier[104,110] name="helper"
      body[1]: ReturnStatement[114,143]
        argument: CallExpression[121,142]
          callee: Identifier[121,124] name="use"
          arguments: BinaryExpression[125,141] operator="+"
            left: Identifier[125,126] name="x"
            right: Literal[129,141] value="KEPT_TOKEN" raw="\"KEPT_TOKEN\""
  body[2]: ExpressionStatement[146,188]
    expression: CallExpression[146,187]
      callee: MemberExpression[146,157]
        object: Identifier[146,153] name="console"
        property: Identifier[154,157] name="log"
      arguments[0]: CallExpression[158,166]
        callee: Identifier[158,162] name="main"
        arguments: ObjectExpression[163,165]
      arguments[1]: CallExpression[168,186]
        callee: Identifier[168,171] name="use"
        arguments: Literal[172,185] value="AGAIN_TOKEN" raw="\"AGAIN_TOKEN\""
```

## prints {"mode":"beautify"}: code

```
function use(value) {
  console.log(value);
  return value;
}
function main(helper) {
  var x = (0, typeof helper);
  return use(x + "KEPT_TOKEN");
}
console.log(main({}), use("AGAIN_TOKEN"));
```

## prints {"mode":"minify"}: code

```
function use(value){console.log(value);return value}function main(helper){var x=(0,typeof helper);return use(x+"KEPT_TOKEN")}console.log(main({}),use("AGAIN_TOKEN"));
```

## prints {"mode":"copy"}: code

```
function use(value) {
	console.log(value);
	return value;
}
function main(helper) {
	var x = (0, typeof helper);
	return use(x + "KEPT_TOKEN");
}
console.log(main({}), use("AGAIN_TOKEN"));

```
