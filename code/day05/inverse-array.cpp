#include <iostream>
#include <vector>
using namespace std;

vector<int> inverse(const vector<int>& arr) {
    vector<int> inv(arr.size());
    for (int i = 0; i < (int)arr.size(); i++) {
        int v = arr[i];
        inv[v] = i;
    }
    return inv;
}

int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }

    vector<int> inv = inverse(arr);
    for (int i = 0; i < n; i++) {
        cout << inv[i] << "\n";
    }
    return 0;
}
