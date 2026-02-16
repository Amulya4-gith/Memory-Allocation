#include <stdio.h>
#define MAX 10

int memory[MAX] = {100, 200, 300, 400};
int n = 4;

void firstFit(int process) {
    for(int i = 0; i < n; i++) {
        if(memory[i] >= process) {
            printf("Allocated in block %d\n", i);
            memory[i] -= process;
            return;
        }
    }
    printf("Allocation failed\n");
}

int main() {
    int process;
    printf("Enter process size: ");
    scanf("%d", &process);
    firstFit(process);
    return 0;
}
