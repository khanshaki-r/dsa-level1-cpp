#include <iostream>
using namespace std;

int anyBaseToDecimal(int n, int b) {
    int ans = 0;
    int power = 1;
    while (n > 0) {
        int digit = n % 10;
        n = n / 10;
        ans = ans + digit * power;
        power = power * b;
    }
    return ans;
}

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

int anyBaseToAnyBase(int n, int b1, int b2) {
    int dec = anyBaseToDecimal(n, b1);
    int ans = decimalToAnyBase(dec, b2);
    return ans;
}

int main() {
    int n, b1, b2;
    cin >> n >> b1 >> b2;
    int ans = anyBaseToAnyBase(n, b1, b2);
    cout << ans << "\n";
    return 0;
}
