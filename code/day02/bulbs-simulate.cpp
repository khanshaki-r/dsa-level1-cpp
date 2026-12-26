#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    for (int bulb = 1; bulb <= n; bulb++) {
        bool on = false;
        for (int pass = 1; pass <= n; pass++) {
            if (bulb % pass == 0) {
                on = !on;
            }
        }
        if (on) {
            cout << bulb << "\n";
        }
    }
    return 0;
}
