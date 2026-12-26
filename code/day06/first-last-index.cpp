#include <iostream>
#include <vector>
using namespace std;

int firstIndex(const vector<int>& arr, int d) {
    int lo = 0;
    int hi = (int)arr.size() - 1;
    int ans = -1;

    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] < d) {
            lo = mid + 1;
        } else if (arr[mid] > d) {
            hi = mid - 1;
        } else {
            ans = mid;
            hi = mid - 1;
        }
    }
    return ans;
}

int lastIndex(const vector<int>& arr, int d) {
    int lo = 0;
    int hi = (int)arr.size() - 1;
    int ans = -1;

    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] < d) {
            lo = mid + 1;
        } else if (arr[mid] > d) {
            hi = mid - 1;
        } else {
            ans = mid;
            lo = mid + 1;
        }
    }
    return ans;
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

    cout << firstIndex(arr, d) << "\n";
    cout << lastIndex(arr, d) << "\n";
    return 0;
}
