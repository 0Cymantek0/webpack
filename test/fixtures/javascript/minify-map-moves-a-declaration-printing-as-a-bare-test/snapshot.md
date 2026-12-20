## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] function[24,32] name[33,38] ([38,39] name[39,43] )[43,44] {[45,46] return[49,55] !/~[56,57] !/~[57,58] name[58,62] .[62,63] name[63,67] ;[67,68] }[70,71] function[73,81] name[82,88] ([88,89] name[89,93] )[93,94] {[95,96] return[99,105] !/~[106,107] !/~[107,108] ([108,109] name[109,113] .[113,114] name[114,115] ||[116,118] name[119,123] .[123,124] name[124,125] )[125,126] ;[126,127] }[129,130] function[132,140] name[141,148] ([148,149] name[149,153] )[153,154] {[155,156] return[159,165] !/~[166,167] !/~[167,168] ([168,169] name[169,173] .[173,174] name[174,179] &[180,181] num[182,183] )[183,184] ;[184,185] }[187,188] name[190,195] ([195,196] name[196,201] )[201,202] &&[203,205] name[206,213] .[213,214] name[214,217] ([217,218] string[218,231|219,230]="NAMED_TOKEN" )[231,232] ;[232,233] name[235,241] ([241,242] name[242,247] )[247,248] &&[249,251] name[252,259] .[259,260] name[260,263] ([263,264] string[264,278|265,277]="EITHER_TOKEN" )[278,279] ;[279,280] name[282,289] ([289,290] name[290,295] )[295,296] &&[297,299] name[300,307] .[307,308] name[308,311] ([311,312] string[312,324|313,323]="FLAG_TOKEN" )[324,325] ;[325,326] return[328,334] string[335,347|336,346]="DONE_TOKEN" ;[347,348] }[349,350] name[351,358] .[358,359] name[359,362] ([362,363] name[365,369] ([369,370] {[370,371] name[372,376] :[376,377] string[378,390|379,389]="NAME_TOKEN" ,[390,391] name[392,393] :[393,394] num[395,396] }[397,398] )[398,399] ,[399,400] name[402,406] ([406,407] {[407,408] name[409,410] :[410,411] num[412,413] }[414,415] )[415,416] ,[416,417] name[419,423] ([423,424] {[424,425] name[426,431] :[431,432] num[433,434] }[435,436] )[436,437] )[438,439] ;[439,440] end=441
```

## parses: tree

```
Program[0,441] sourceType="module"
  body[0]: FunctionDeclaration[0,350]
    id: Identifier[9,13] name="main"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,350]
      body[0]: FunctionDeclaration[24,71]
        id: Identifier[33,38] name="named"
        params: Identifier[39,43] name="item"
        body: BlockStatement[45,71]
          body: ReturnStatement[49,68]
            argument: UnaryExpression[56,67] prefix operator="!"
              argument: UnaryExpression[57,67] prefix operator="!"
                argument: MemberExpression[58,67]
                  object: Identifier[58,62] name="item"
                  property: Identifier[63,67] name="name"
      body[1]: FunctionDeclaration[73,130]
        id: Identifier[82,88] name="either"
        params: Identifier[89,93] name="item"
        body: BlockStatement[95,130]
          body: ReturnStatement[99,127]
            argument: UnaryExpression[106,126] prefix operator="!"
              argument: UnaryExpression[107,126] prefix operator="!"
                argument: LogicalExpression[109,125] operator="||"
                  left: MemberExpression[109,115]
                    object: Identifier[109,113] name="item"
                    property: Identifier[114,115] name="a"
                  right: MemberExpression[119,125]
                    object: Identifier[119,123] name="item"
                    property: Identifier[124,125] name="b"
      body[2]: FunctionDeclaration[132,188]
        id: Identifier[141,148] name="flagged"
        params: Identifier[149,153] name="item"
        body: BlockStatement[155,188]
          body: ReturnStatement[159,185]
            argument: UnaryExpression[166,184] prefix operator="!"
              argument: UnaryExpression[167,184] prefix operator="!"
                argument: BinaryExpression[169,183] operator="&"
                  left: MemberExpression[169,179]
                    object: Identifier[169,173] name="item"
                    property: Identifier[174,179] name="flags"
                  right: Literal[182,183] value=4 raw="4"
      body[3]: ExpressionStatement[190,233]
        expression: LogicalExpression[190,232] operator="&&"
          left: CallExpression[190,202]
            callee: Identifier[190,195] name="named"
            arguments: Identifier[196,201] name="value"
          right: CallExpression[206,232]
            callee: MemberExpression[206,217]
              object: Identifier[206,213] name="console"
              property: Identifier[214,217] name="log"
            arguments: Literal[218,231] value="NAMED_TOKEN" raw="\"NAMED_TOKEN\""
      body[4]: ExpressionStatement[235,280]
        expression: LogicalExpression[235,279] operator="&&"
          left: CallExpression[235,248]
            callee: Identifier[235,241] name="either"
            arguments: Identifier[242,247] name="value"
          right: CallExpression[252,279]
            callee: MemberExpression[252,263]
              object: Identifier[252,259] name="console"
              property: Identifier[260,263] name="log"
            arguments: Literal[264,278] value="EITHER_TOKEN" raw="\"EITHER_TOKEN\""
      body[5]: ExpressionStatement[282,326]
        expression: LogicalExpression[282,325] operator="&&"
          left: CallExpression[282,296]
            callee: Identifier[282,289] name="flagged"
            arguments: Identifier[290,295] name="value"
          right: CallExpression[300,325]
            callee: MemberExpression[300,311]
              object: Identifier[300,307] name="console"
              property: Identifier[308,311] name="log"
            arguments: Literal[312,324] value="FLAG_TOKEN" raw="\"FLAG_TOKEN\""
      body[6]: ReturnStatement[328,348]
        argument: Literal[335,347] value="DONE_TOKEN" raw="\"DONE_TOKEN\""
  body[1]: ExpressionStatement[351,440]
    expression: CallExpression[351,439]
      callee: MemberExpression[351,362]
        object: Identifier[351,358] name="console"
        property: Identifier[359,362] name="log"
      arguments[0]: CallExpression[365,399]
        callee: Identifier[365,369] name="main"
        arguments: ObjectExpression[370,398]
          properties[0]: Property[372,390] kind="init"
            key: Identifier[372,376] name="name"
            value: Literal[378,390] value="NAME_TOKEN" raw="\"NAME_TOKEN\""
          properties[1]: Property[392,396] kind="init"
            key: Identifier[392,393] name="a"
            value: Literal[395,396] value=1 raw="1"
      arguments[1]: CallExpression[402,416]
        callee: Identifier[402,406] name="main"
        arguments: ObjectExpression[407,415]
          properties: Property[409,413] kind="init"
            key: Identifier[409,410] name="b"
            value: Literal[412,413] value=2 raw="2"
      arguments[2]: CallExpression[419,437]
        callee: Identifier[419,423] name="main"
        arguments: ObjectExpression[424,436]
          properties: Property[426,434] kind="init"
            key: Identifier[426,431] name="flags"
            value: Literal[433,434] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function main(value) {
  function named(item) {
    return !!item.name;
  }
  function either(item) {
    return !!(item.a || item.b);
  }
  function flagged(item) {
    return !!(item.flags & 4);
  }
  named(value) && console.log("NAMED_TOKEN");
  either(value) && console.log("EITHER_TOKEN");
  flagged(value) && console.log("FLAG_TOKEN");
  return "DONE_TOKEN";
}
console.log(
  main({ name: "NAME_TOKEN", a: 1 }),
  main({ b: 2 }),
  main({ flags: 4 })
);
```

## prints {"mode":"minify"}: code

```
function main(value){function named(item){return!!item.name}function either(item){return!!(item.a||item.b)}function flagged(item){return!!(item.flags&4)}named(value)&&console.log("NAMED_TOKEN");either(value)&&console.log("EITHER_TOKEN");flagged(value)&&console.log("FLAG_TOKEN");return"DONE_TOKEN"}console.log(main({name:"NAME_TOKEN",a:1}),main({b:2}),main({flags:4}));
```

## prints {"mode":"copy"}: code

```
function main(value) {
	function named(item) {
		return !!item.name;
	}
	function either(item) {
		return !!(item.a || item.b);
	}
	function flagged(item) {
		return !!(item.flags & 4);
	}
	named(value) && console.log("NAMED_TOKEN");
	either(value) && console.log("EITHER_TOKEN");
	flagged(value) && console.log("FLAG_TOKEN");
	return "DONE_TOKEN";
}
console.log(
	main({ name: "NAME_TOKEN", a: 1 }),
	main({ b: 2 }),
	main({ flags: 4 })
);

```
