#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    int mid = n / 2 + 1;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            bool star;
            if (i == 1) {
                star = j <= mid || j == n;
            } else if (i < mid) {
                star = j == mid || j == n;
            } else if (i == mid) {
                star = true;
            } else if (i < n) {
                star = j == 1 || j == mid;
            } else {
                star = j == 1 || j >= mid;
            }

            if (star) {
                cout << "*\t";
            } else {
                cout << "\t";
            }
        }
        cout << "\n";
    }
    return 0;
}
