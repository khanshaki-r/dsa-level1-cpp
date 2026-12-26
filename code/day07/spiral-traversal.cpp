#include <iostream>
#include <vector>
using namespace std;

void spiralDisplay(const vector<vector<int>>& arr) {
    int n = (int)arr.size();
    int m = (int)arr[0].size();
    int minr = 0, minc = 0;
    int maxr = n - 1, maxc = m - 1;
    int total = n * m;
    int cnt = 0;

    while (cnt < total) {
        // left wall: top to bottom
        for (int i = minr, j = minc; i <= maxr && cnt < total; i++) {
            cout << arr[i][j] << "\n";
            cnt++;
        }
        minc++;

        // bottom wall: left to right
        for (int i = maxr, j = minc; j <= maxc && cnt < total; j++) {
            cout << arr[i][j] << "\n";
            cnt++;
        }
        maxr--;

        // right wall: bottom to top
        for (int i = maxr, j = maxc; i >= minr && cnt < total; i--) {
            cout << arr[i][j] << "\n";
            cnt++;
        }
        maxc--;

        // top wall: right to left
        for (int i = minr, j = maxc; j >= minc && cnt < total; j--) {
            cout << arr[i][j] << "\n";
            cnt++;
        }
        minr++;
    }
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> arr(n, vector<int>(m));
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            cin >> arr[i][j];
        }
    }

    spiralDisplay(arr);
    return 0;
}
