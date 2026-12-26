#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    for (int i = 1; i <= n; i++) {
        cout << i << " ";
    }
    cout << "\n";

    int sum = 0;
    int k = 1;
    while (k <= n) {
        sum = sum + k;
        k++;
    }
    cout << sum << "\n";
    return 0;
}
