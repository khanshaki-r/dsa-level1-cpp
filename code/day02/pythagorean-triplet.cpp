#include <iostream>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;

    int largest = a;
    if (b >= largest) {
        largest = b;
    }
    if (c >= largest) {
        largest = c;
    }

    bool isTriplet;
    if (largest == a) {
        isTriplet = (b * b + c * c == a * a);
    } else if (largest == b) {
        isTriplet = (a * a + c * c == b * b);
    } else {
        isTriplet = (a * a + b * b == c * c);
    }

    cout << boolalpha << isTriplet << "\n";
    return 0;
}
