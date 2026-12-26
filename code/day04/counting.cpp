#include <iostream>
using namespace std;

int main() {
    int b, n;
    cin >> b >> n;

    // three places, worth b*b, b and 1
    int d2 = 0, d1 = 0, d0 = 0;
    for (int i = 0; i <= n; i++) {
        cout << i << " = " << d2 << d1 << d0 << "\n";

        d0++;
        // digit b does not exist: reset, carry left
        if (d0 == b) {
            d0 = 0;
            d1++;
        }
        if (d1 == b) {
            d1 = 0;
            d2++;
        }
    }
    return 0;
}
