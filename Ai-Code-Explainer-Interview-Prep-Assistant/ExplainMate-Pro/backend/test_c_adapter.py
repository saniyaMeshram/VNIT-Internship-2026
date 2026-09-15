from language_adapters.c_adapter import execute

code = r'''
#include <stdio.h>

int main() {
    int x = 10;
    int y = 20;

    printf("%d\n", x + y);

    return 0;
}
'''

result = execute(code)

print(result)