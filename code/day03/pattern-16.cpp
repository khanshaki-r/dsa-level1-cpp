#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    int st = 1;
    int sp = 2 * n - 3;
    for (int i = 1; i <= n; i++) {
        int val = 1;
        for (int j = 1; j <= st; j++) {
            cout << val << "\t";
            val++;
        }
        for (int j = 1; j <= sp; j++) {
            cout << "\t";
        }
        if (i == n) {
            st--;
            val--;
        }
        for (int j = 1; j <= st; j++) {
            val--;
            cout << val << "\t";
        }
        cout << "\n";

        st++;
        sp -= 2;
    }
    return 0;
}
