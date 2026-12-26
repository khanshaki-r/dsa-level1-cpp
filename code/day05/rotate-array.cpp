#include <iostream>
#include <utility>
#include <vector>
using namespace std;

void display(const vector<int>& arr) {
    for (int i = 0; i < (int)arr.size(); i++) {
        cout << arr[i] << " ";
    }
    cout << "\n";
}

void reverseRange(vector<int>& arr, int i, int j) {
    while (i < j) {
        swap(arr[i], arr[j]);
        i++;
        j--;
    }
}

void rotateArray(vector<int>& arr, int k) {
    int n = (int)arr.size();
    k = k % n;
    if (k < 0) {
        k += n;
    }

    reverseRange(arr, 0, n - k - 1);
    reverseRange(arr, n - k, n - 1);
    reverseRange(arr, 0, n - 1);
}

int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }
    int k;
    cin >> k;

    rotateArray(arr, k);
    display(arr);
    return 0;
}
