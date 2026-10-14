from language_adapters.javascript_adapter import execute


code = r'''
let x = 10;
let y = 20;

console.log(x + y);
'''


result = execute(code)

print(result)