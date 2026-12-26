#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    while (n != 0) {
        int last = n % 10;
        int rest = n / 10;
        cout << n << " = " << rest << " * 10 + " << last << "\n";
        n = rest;
    }
    return 0;
}
