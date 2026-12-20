## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] {[12,13] name[14,19] :[19,20] string[21,34|22,33]="STORE_TOKEN" }[35,36] ;[36,37] function[38,46] name[47,51] ([51,52] name[52,56] )[56,57] {[58,59] name[61,68] .[68,69] name[69,72] ([72,73] ([76,77] function[77,85] ([86,87] name[87,92] )[92,93] {[94,95] return[99,105] name[106,111] ;[111,112] }[115,116] )[116,117] ([117,118] ([118,119] name[119,123] ,[123,124] name[125,130] .[130,131] name[131,136] )[136,137] )[137,138] )[140,141] ;[141,142] }[143,144] name[145,149] ([149,150] num[150,151] )[151,152] ;[152,153] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body[0]: VariableDeclaration[0,37] kind="var"
    declarations: VariableDeclarator[4,36]
      id: Identifier[4,9] name="store"
      init: ObjectExpression[12,36]
        properties: Property[14,34] kind="init"
          key: Identifier[14,19] name="token"
          value: Literal[21,34] value="STORE_TOKEN" raw="\"STORE_TOKEN\""
  body[1]: FunctionDeclaration[38,144]
    id: Identifier[47,51] name="main"
    params: Identifier[52,56] name="skip"
    body: BlockStatement[58,144]
      body: ExpressionStatement[61,142]
        expression: CallExpression[61,141]
          callee: MemberExpression[61,72]
            object: Identifier[61,68] name="console"
            property: Identifier[69,72] name="log"
          arguments: CallExpression[76,138]
            callee: FunctionExpression[77,116]
              params: Identifier[87,92] name="value"
              body: BlockStatement[94,116]
                body: ReturnStatement[99,112]
                  argument: Identifier[106,111] name="value"
            arguments: SequenceExpression[119,136]
              expressions[0]: Identifier[119,123] name="skip"
              expressions[1]: MemberExpression[125,136]
                object: Identifier[125,130] name="store"
                property: Identifier[131,136] name="token"
  body[2]: ExpressionStatement[145,153]
    expression: CallExpression[145,152]
      callee: Identifier[145,149] name="main"
      arguments: Literal[150,151] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var store = { token: "STORE_TOKEN" };
function main(skip) {
  console.log(
    function (value) {
      return value;
    }((skip, store.token))
  );
}
main(1);
```

## prints {"mode":"minify"}: code

```
var store={token:"STORE_TOKEN"};function main(skip){console.log(function(value){return value}((skip,store.token)))}main(1);
```

## prints {"mode":"copy"}: code

```
var store = { token: "STORE_TOKEN" };
function main(skip) {
	console.log(
		(function (value) {
			return value;
		})((skip, store.token))
	);
}
main(1);

```
