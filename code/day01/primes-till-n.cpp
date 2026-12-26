#include <iostream>
using namespace std;

int main() {
    int low, high;
    cin >> low >> high;

    for (int n = low; n <= high; n++) {
        bool isPrime = n >= 2;
        for (int div = 2; div * div <= n; div++) {
            if (n % div == 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            cout << n << "\n";
        }
    }
    return 0;
}
