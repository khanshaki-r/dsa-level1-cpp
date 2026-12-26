#include <iostream>
using namespace std;

int getSum(int b, int n1, int n2) {
    int ans = 0;
    int carry = 0;
    int power = 1;
    while (n1 > 0 || n2 > 0 || carry > 0) {
        int d1 = n1 % 10;
        int d2 = n2 % 10;
        n1 = n1 / 10;
        n2 = n2 / 10;

        int sum = d1 + d2 + carry;
        int digit = sum % b;
        carry = sum / b;

        ans = ans + digit * power;
        power = power * 10;
    }
    return ans;
}

int getProductWithSingleDigit(int b, int n1, int d2) {
    int ans = 0;
    int carry = 0;
    int power = 1;
    while (n1 > 0 || carry > 0) {
        int d1 = n1 % 10;
        n1 = n1 / 10;

        int prod = d1 * d2 + carry;
        int digit = prod % b;
        carry = prod / b;

        ans = ans + digit * power;
        power = power * 10;
    }
    return ans;
}

int getProduct(int b, int n1, int n2) {
    int ans = 0;
    int power = 1;
    while (n2 > 0) {
        int d2 = n2 % 10;
        n2 = n2 / 10;

        int single = getProductWithSingleDigit(b, n1, d2);
        ans = getSum(b, ans, single * power);
        power = power * 10;
    }
    return ans;
}

int main() {
    int b, n1, n2;
    cin >> b >> n1 >> n2;
    int ans = getProduct(b, n1, n2);
    cout << ans << "\n";
    return 0;
}
