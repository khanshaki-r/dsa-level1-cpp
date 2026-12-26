#include <iostream>
#include <vector>
using namespace std;

int findElement(const vector<int>& arr, int d) {
    for (int i = 0; i < (int)arr.size(); i++) {
        if (arr[i] == d) {
            return i;
        }
    }
    return -1;
}

int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }
    int d;
    cin >> d;

    cout << findElement(arr, d) << "\n";
    return 0;
}
