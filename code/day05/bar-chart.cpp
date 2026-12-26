#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }

    int tallest = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > tallest) {
            tallest = arr[i];
        }
    }

    for (int level = tallest; level >= 1; level--) {
        for (int i = 0; i < n; i++) {
            if (arr[i] >= level) {
                cout << "*\t";
            } else {
                cout << "\t";
            }
        }
        cout << "\n";
    }
    return 0;
}
