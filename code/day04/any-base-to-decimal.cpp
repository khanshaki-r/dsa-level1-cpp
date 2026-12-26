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

int main() {
    int n, b;
    cin >> n >> b;
    int ans = anyBaseToDecimal(n, b);
    cout << ans << "\n";
    return 0;
}
