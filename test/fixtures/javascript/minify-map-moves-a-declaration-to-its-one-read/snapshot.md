## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] name[19,26] .[26,27] name[27,30] ([30,31] string[31,44|32,43]="INDEX_TOKEN" ,[44,45] name[46,49] ([49,50] string[50,63|51,62]="DEFUN_TOKEN" )[63,64] )[64,65] ;[65,66] function[68,76] name[77,80] ([80,81] name[81,86] )[86,87] {[88,89] try[92,95] {[96,97] return[101,107] name[108,113] .[113,114] name[114,125] ([125,126] )[126,127] ;[127,128] }[131,132] finally[133,140] {[141,142] name[146,151] ([151,152] string[152,164|153,163]="STEP_TOKEN" )[164,165] ;[165,166] }[169,170] }[172,173] }[174,175] function[176,184] name[185,190] ([190,191] name[191,195] )[195,196] {[197,198] return[200,206] name[207,211] .[211,212] name[212,218] ;[218,219] }[220,221] name[222,226] ([226,227] )[227,228] ;[228,229] end=230
```

## parses: tree

```
Program[0,230] sourceType="module"
  body[0]: FunctionDeclaration[0,175]
    id: Identifier[9,13] name="main"
    body: BlockStatement[16,175]
      body[0]: ExpressionStatement[19,66]
        expression: CallExpression[19,65]
          callee: MemberExpression[19,30]
            object: Identifier[19,26] name="console"
            property: Identifier[27,30] name="log"
          arguments[0]: Literal[31,44] value="INDEX_TOKEN" raw="\"INDEX_TOKEN\""
          arguments[1]: CallExpression[46,64]
            callee: Identifier[46,49] name="run"
            arguments: Literal[50,63] value="DEFUN_TOKEN" raw="\"DEFUN_TOKEN\""
      body[1]: FunctionDeclaration[68,173]
        id: Identifier[77,80] name="run"
        params: Identifier[81,86] name="value"
        body: BlockStatement[88,173]
          body: TryStatement[92,170]
            block: BlockStatement[96,132]
              body: ReturnStatement[101,128]
                argument: CallExpression[108,127]
                  callee: MemberExpression[108,125]
                    object: Identifier[108,113] name="value"
                    property: Identifier[114,125] name="toUpperCase"
            finalizer: BlockStatement[141,170]
              body: ExpressionStatement[146,166]
                expression: CallExpression[146,165]
                  callee: Identifier[146,151] name="track"
                  arguments: Literal[152,164] value="STEP_TOKEN" raw="\"STEP_TOKEN\""
  body[1]: FunctionDeclaration[176,221]
    id: Identifier[185,190] name="track"
    params: Identifier[191,195] name="name"
    body: BlockStatement[197,221]
      body: ReturnStatement[200,219]
        argument: MemberExpression[207,218]
          object: Identifier[207,211] name="name"
          property: Identifier[212,218] name="length"
  body[2]: ExpressionStatement[222,229]
    expression: CallExpression[222,228]
      callee: Identifier[222,226] name="main"
```

## prints {"mode":"beautify"}: code

```
function main() {
  console.log("INDEX_TOKEN", run("DEFUN_TOKEN"));
  function run(value) {
    try {
      return value.toUpperCase();
    } finally {
      track("STEP_TOKEN");
    }
  }
}
function track(name) {
  return name.length;
}
main();
```

## prints {"mode":"minify"}: code

```
function main(){console.log("INDEX_TOKEN",run("DEFUN_TOKEN"));function run(value){try{return value.toUpperCase()}finally{track("STEP_TOKEN")}}}function track(name){return name.length}main();
```

## prints {"mode":"copy"}: code

```
function main() {
	console.log("INDEX_TOKEN", run("DEFUN_TOKEN"));
	function run(value) {
		try {
			return value.toUpperCase();
		} finally {
			track("STEP_TOKEN");
		}
	}
}
function track(name) {
	return name.length;
}
main();

```
