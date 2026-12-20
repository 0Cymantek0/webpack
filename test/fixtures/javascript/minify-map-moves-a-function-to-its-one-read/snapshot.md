## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] const[19,24] name[25,30] =[31,32] ([33,34] name[34,39] )[39,40] =>[41,43] {[44,45] name[48,51] name[52,55] =[56,57] name[58,63] ;[63,64] for[67,70] ([71,72] name[72,75] name[76,77] =[78,79] num[80,81] ;[81,82] name[83,84] </>/<=/>=[85,86] num[87,88] ;[88,89] name[90,91] ++/--[91,93] )[93,94] {[95,96] name[100,103] _=[104,106] name[107,108] ;[108,109] name[113,116] _=[117,119] name[120,121] ;[121,122] }[125,126] return[129,135] string[136,149|137,148]="MOVED_TOKEN" +/-[150,151] name[152,155] ;[155,156] }[158,159] ;[159,160] name[162,169] .[169,170] name[170,173] ([173,174] string[174,187|175,186]="INDEX_TOKEN" ,[187,188] name[189,194] ([194,195] num[195,196] )[196,197] )[197,198] ;[198,199] }[200,201] name[202,206] ([206,207] )[207,208] ;[208,209] end=210
```

## parses: tree

```
Program[0,210] sourceType="module"
  body[0]: FunctionDeclaration[0,201]
    id: Identifier[9,13] name="main"
    body: BlockStatement[16,201]
      body[0]: VariableDeclaration[19,160] kind="const"
        declarations: VariableDeclarator[25,159]
          id: Identifier[25,30] name="total"
          init: ArrowFunctionExpression[33,159]
            params: Identifier[34,39] name="limit"
            body: BlockStatement[44,159]
              body[0]: VariableDeclaration[48,64] kind="let"
                declarations: VariableDeclarator[52,63]
                  id: Identifier[52,55] name="sum"
                  init: Identifier[58,63] name="limit"
              body[1]: ForStatement[67,126]
                init: VariableDeclaration[72,81] kind="let"
                  declarations: VariableDeclarator[76,81]
                    id: Identifier[76,77] name="i"
                    init: Literal[80,81] value=0 raw="0"
                test: BinaryExpression[83,88] operator="<"
                  left: Identifier[83,84] name="i"
                  right: Literal[87,88] value=3 raw="3"
                update: UpdateExpression[90,93] operator="++"
                  argument: Identifier[90,91] name="i"
                body: BlockStatement[95,126]
                  body[0]: ExpressionStatement[100,109]
                    expression: AssignmentExpression[100,108] operator="+="
                      left: Identifier[100,103] name="sum"
                      right: Identifier[107,108] name="i"
                  body[1]: ExpressionStatement[113,122]
                    expression: AssignmentExpression[113,121] operator="+="
                      left: Identifier[113,116] name="sum"
                      right: Identifier[120,121] name="i"
              body[2]: ReturnStatement[129,156]
                argument: BinaryExpression[136,155] operator="+"
                  left: Literal[136,149] value="MOVED_TOKEN" raw="\"MOVED_TOKEN\""
                  right: Identifier[152,155] name="sum"
      body[1]: ExpressionStatement[162,199]
        expression: CallExpression[162,198]
          callee: MemberExpression[162,173]
            object: Identifier[162,169] name="console"
            property: Identifier[170,173] name="log"
          arguments[0]: Literal[174,187] value="INDEX_TOKEN" raw="\"INDEX_TOKEN\""
          arguments[1]: CallExpression[189,197]
            callee: Identifier[189,194] name="total"
            arguments: Literal[195,196] value=1 raw="1"
  body[1]: ExpressionStatement[202,209]
    expression: CallExpression[202,208]
      callee: Identifier[202,206] name="main"
```

## prints {"mode":"beautify"}: code

```
function main() {
  const total = (limit) => {
    let sum = limit;
    for (let i = 0; i < 3; i++) {
      sum += i;
      sum += i;
    }
    return "MOVED_TOKEN" + sum;
  };
  console.log("INDEX_TOKEN", total(1));
}
main();
```

## prints {"mode":"minify"}: code

```
function main(){const total=limit=>{let sum=limit;for(let i=0;i<3;i++){sum+=i;sum+=i}return"MOVED_TOKEN"+sum};console.log("INDEX_TOKEN",total(1))}main();
```

## prints {"mode":"copy"}: code

```
function main() {
	const total = (limit) => {
		let sum = limit;
		for (let i = 0; i < 3; i++) {
			sum += i;
			sum += i;
		}
		return "MOVED_TOKEN" + sum;
	};
	console.log("INDEX_TOKEN", total(1));
}
main();

```
