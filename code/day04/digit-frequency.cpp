#include <iostream>
using namespace std;

int digitFrequency(int n, int d) {
    int count = 0;
    while (n > 0) {
        int digit = n % 10;
        if (digit == d) {
            count++;
        }
        n = n / 10;
    }
    return count;
}

int main() {
    int n, d;
    cin >> n >> d;
    int f = digitFrequency(n, d);
    cout << f << "\n";
    return 0;
}
