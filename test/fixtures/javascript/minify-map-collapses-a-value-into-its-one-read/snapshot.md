## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] const[19,24] name[25,32] =[33,34] name[35,39] ([39,40] name[40,44] ([44,45] string[45,62|46,61]="COLLAPSED_TOKEN" )[62,63] )[63,64] ;[64,65] name[67,74] .[74,75] name[75,78] ([78,79] name[79,86] )[86,87] ;[87,88] }[89,90] function[91,99] name[100,104] ([104,105] name[105,110] )[110,111] {[112,113] return[115,121] string[122,125|123,124]="[" +/-[126,127] name[128,133] +/-[134,135] string[136,139|137,138]="]" ;[139,140] }[141,142] function[143,151] name[152,156] ([156,157] name[157,161] )[161,162] {[163,164] return[166,172] name[173,177] .[177,178] name[178,189] ([189,190] )[190,191] ;[191,192] }[193,194] name[195,199] ([199,200] )[200,201] ;[201,202] end=203
```

## parses: tree

```
Program[0,203] sourceType="module"
  body[0]: FunctionDeclaration[0,90]
    id: Identifier[9,13] name="main"
    body: BlockStatement[16,90]
      body[0]: VariableDeclaration[19,65] kind="const"
        declarations: VariableDeclarator[25,64]
          id: Identifier[25,32] name="message"
          init: CallExpression[35,64]
            callee: Identifier[35,39] name="wrap"
            arguments: CallExpression[40,63]
              callee: Identifier[40,44] name="read"
              arguments: Literal[45,62] value="COLLAPSED_TOKEN" raw="\"COLLAPSED_TOKEN\""
      body[1]: ExpressionStatement[67,88]
        expression: CallExpression[67,87]
          callee: MemberExpression[67,78]
            object: Identifier[67,74] name="console"
            property: Identifier[75,78] name="log"
          arguments: Identifier[79,86] name="message"
  body[1]: FunctionDeclaration[91,142]
    id: Identifier[100,104] name="wrap"
    params: Identifier[105,110] name="value"
    body: BlockStatement[112,142]
      body: ReturnStatement[115,140]
        argument: BinaryExpression[122,139] operator="+"
          left: BinaryExpression[122,133] operator="+"
            left: Literal[122,125] value="[" raw="\"[\""
            right: Identifier[128,133] name="value"
          right: Literal[136,139] value="]" raw="\"]\""
  body[2]: FunctionDeclaration[143,194]
    id: Identifier[152,156] name="read"
    params: Identifier[157,161] name="name"
    body: BlockStatement[163,194]
      body: ReturnStatement[166,192]
        argument: CallExpression[173,191]
          callee: MemberExpression[173,189]
            object: Identifier[173,177] name="name"
            property: Identifier[178,189] name="toUpperCase"
  body[3]: ExpressionStatement[195,202]
    expression: CallExpression[195,201]
      callee: Identifier[195,199] name="main"
```

## prints {"mode":"beautify"}: code

```
function main() {
  const message = wrap(read("COLLAPSED_TOKEN"));
  console.log(message);
}
function wrap(value) {
  return "[" + value + "]";
}
function read(name) {
  return name.toUpperCase();
}
main();
```

## prints {"mode":"minify"}: code

```
function main(){const message=wrap(read("COLLAPSED_TOKEN"));console.log(message)}function wrap(value){return"["+value+"]"}function read(name){return name.toUpperCase()}main();
```

## prints {"mode":"copy"}: code

```
function main() {
	const message = wrap(read("COLLAPSED_TOKEN"));
	console.log(message);
}
function wrap(value) {
	return "[" + value + "]";
}
function read(name) {
	return name.toUpperCase();
}
main();

```
