#include <iostream>
using namespace std;

// returns n2 - n1 in base b (n2 >= n1)
int getDifference(int b, int n1, int n2) {
    int ans = 0;
    int borrow = 0;
    int power = 1;
    while (n2 > 0) {
        int d1 = n1 % 10;
        int d2 = n2 % 10;
        n1 = n1 / 10;
        n2 = n2 / 10;

        int digit = d2 + borrow - d1;
        if (digit < 0) {
            digit = digit + b;
            borrow = -1;
        } else {
            borrow = 0;
        }

        ans = ans + digit * power;
        power = power * 10;
    }
    return ans;
}

int main() {
    int b, n1, n2;
    cin >> b >> n1 >> n2;
    int ans = getDifference(b, n1, n2);
    cout << ans << "\n";
    return 0;
}
