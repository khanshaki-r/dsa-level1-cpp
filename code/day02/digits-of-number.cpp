#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    int div = 1;
    while (n / div >= 10) {
        div = div * 10;
    }

    while (div != 0) {
        int digit = n / div;
        cout << digit << "\n";
        n = n % div;
        div = div / 10;
    }
    return 0;
}
