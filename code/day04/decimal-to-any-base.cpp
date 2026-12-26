#include <iostream>
using namespace std;

int decimalToAnyBase(int n, int b) {
    int ans = 0;
    int power = 1;
    while (n > 0) {
        int digit = n % b;
        n = n / b;
        ans = ans + digit * power;
        power = power * 10;
    }
    return ans;
}

int main() {
    int n, b;
    cin >> n >> b;
    int ans = decimalToAnyBase(n, b);
    cout << ans << "\n";
    return 0;
}
