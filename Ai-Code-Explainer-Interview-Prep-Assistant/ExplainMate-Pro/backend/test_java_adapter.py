from language_adapters.java_adapter import execute

code = r'''
public class Main {
    public static void main(String[] args) {
        int x = 10;
        int y = 20;

        System.out.println(x + y);
    }
}
'''

result = execute(code)

print(result)