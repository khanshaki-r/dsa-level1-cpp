#include <iostream>
#include <vector>
using namespace std;

void searchSorted(const vector<vector<int>>& arr, int x) {
    int n = (int)arr.size();
    int i = 0;
    int j = n - 1;

    while (i < n && j >= 0) {
        if (arr[i][j] == x) {
            cout << i << "\n";
            cout << j << "\n";
            return;
        } else if (arr[i][j] > x) {
            j--;
        } else {
            i++;
        }
    }
    cout << "Not Found" << "\n";
}

int main() {
    int n;
    cin >> n;
    vector<vector<int>> arr(n, vector<int>(n));
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            cin >> arr[i][j];
        }
    }
    int x;
    cin >> x;

    searchSorted(arr, x);
    return 0;
}
