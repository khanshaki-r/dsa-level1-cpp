#include <iostream>
#include <vector>
using namespace std;

int findSpan(const vector<int>& arr) {
    int largest = arr[0];
    int smallest = arr[0];
    for (int i = 1; i < (int)arr.size(); i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
        if (arr[i] < smallest) {
            smallest = arr[i];
        }
    }
    return largest - smallest;
}

int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }

    cout << findSpan(arr) << "\n";
    return 0;
}
