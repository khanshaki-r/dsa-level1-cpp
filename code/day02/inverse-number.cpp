#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    int inv = 0;
    int pos = 1;
    while (n != 0) {
        int digit = n % 10;

        int place = 1;
        for (int i = 1; i < digit; i++) {
            place = place * 10;
        }
        inv = inv + pos * place;

        n = n / 10;
        pos++;
    }
    cout << inv << "\n";
    return 0;
}
