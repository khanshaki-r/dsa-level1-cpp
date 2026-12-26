#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }

    int total = 1;
    for (int i = 0; i < n; i++) {
        total = total * 2;
    }

    for (int i = 0; i < total; i++) {
        string line = "";
        int temp = i;
        for (int j = n - 1; j >= 0; j--) {
            int bit = temp % 2;
            temp = temp / 2;
            if (bit == 0) {
                line = "-\t" + line;
            } else {
                line = to_string(arr[j]) + "\t" + line;
            }
        }
        cout << line << "\n";
    }
    return 0;
}
