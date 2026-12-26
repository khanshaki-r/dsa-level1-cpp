#include <iostream>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;

    int digits = 0;
    int temp = n;
    while (temp != 0) {
        temp = temp / 10;
        digits++;
    }

    k = k % digits;
    if (k < 0) {
        k = k + digits;
    }

    int div = 1;
    int mult = 1;
    for (int i = 1; i <= digits; i++) {
        if (i <= k) {
            div = div * 10;
        } else {
            mult = mult * 10;
        }
    }

    int q = n / div;
    int r = n % div;
    int ans = r * mult + q;
    cout << ans << "\n";
    return 0;
}
