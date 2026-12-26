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
    int d;
    cin >> d;

    int lo = 0;
    int hi = n - 1;
    int ceilVal = -1;
    int floorVal = -1;

    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] < d) {
            floorVal = arr[mid];
            lo = mid + 1;
        } else if (arr[mid] > d) {
            ceilVal = arr[mid];
            hi = mid - 1;
        } else {
            ceilVal = arr[mid];
            floorVal = arr[mid];
            break;
        }
    }

    cout << ceilVal << "\n";
    cout << floorVal << "\n";
    return 0;
}
