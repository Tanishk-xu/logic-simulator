#include <stdio.h>
#include <string.h>

int main() {
    char gate[10];
    int a, b;

    scanf("%s", gate);
    scanf("%d %d", &a, &b);

    if (strcmp(gate, "AND") == 0)
        printf("%d", a & b);
    else if (strcmp(gate, "OR") == 0)
        printf("%d", a | b);
    else if (strcmp(gate, "XOR") == 0)
        printf("%d", a ^ b);
    else if (strcmp(gate, "NOT") == 0)
        printf("%d", !a);

    return 0;
}