#include <iostream>
#include <utility>
#include <vector>
using namespace std;

vector<int> fillOnedFromShell(const vector<vector<int>>& arr, int s) {
    int n = (int)arr.size();
    int m = (int)arr[0].size();
    int minr = s - 1, minc = s - 1;
    int maxr = n - s, maxc = m - s;
    int rows = maxr - minr + 1;
    int cols = maxc - minc + 1;
    vector<int> oned(2 * (rows + cols) - 4);
    int idx = 0;

    // left wall: top to bottom (both corners)
    for (int i = minr, j = minc; i <= maxr; i++) {
        oned[idx] = arr[i][j];
        idx++;
    }
    // bottom wall: left to right (its left corner is already taken)
    for (int i = maxr, j = minc + 1; j <= maxc; j++) {
        oned[idx] = arr[i][j];
        idx++;
    }
    // right wall: bottom to top (its bottom corner is already taken)
    for (int i = maxr - 1, j = maxc; i >= minr; i--) {
        oned[idx] = arr[i][j];
        idx++;
    }
    // top wall: right to left (both its corners are already taken)
    for (int i = minr, j = maxc - 1; j >= minc + 1; j--) {
        oned[idx] = arr[i][j];
        idx++;
    }
    return oned;
}

void reverseRange(vector<int>& oned, int lo, int hi) {
    while (lo < hi) {
        swap(oned[lo], oned[hi]);
        lo++;
        hi--;
    }
}

void rotateOned(vector<int>& oned, int r) {
    int len = (int)oned.size();
    r = r % len;
    if (r < 0) {
        r = r + len;
    }
    reverseRange(oned, 0, len - r - 1);
    reverseRange(oned, len - r, len - 1);
    reverseRange(oned, 0, len - 1);
}

void fillShellFromOned(vector<vector<int>>& arr, int s, const vector<int>& oned) {
    int n = (int)arr.size();
    int m = (int)arr[0].size();
    int minr = s - 1, minc = s - 1;
    int maxr = n - s, maxc = m - s;
    int idx = 0;

    for (int i = minr, j = minc; i <= maxr; i++) {
        arr[i][j] = oned[idx];
        idx++;
    }
    for (int i = maxr, j = minc + 1; j <= maxc; j++) {
        arr[i][j] = oned[idx];
        idx++;
    }
    for (int i = maxr - 1, j = maxc; i >= minr; i--) {
        arr[i][j] = oned[idx];
        idx++;
    }
    for (int i = minr, j = maxc - 1; j >= minc + 1; j--) {
        arr[i][j] = oned[idx];
        idx++;
    }
}

void rotateShell(vector<vector<int>>& arr, int s, int r) {
    vector<int> oned = fillOnedFromShell(arr, s);
    rotateOned(oned, r);
    fillShellFromOned(arr, s, oned);
}

void display(const vector<vector<int>>& arr) {
    int n = (int)arr.size();
    int m = (int)arr[0].size();
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            cout << arr[i][j] << " ";
        }
        cout << "\n";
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
    int s, r;
    cin >> s >> r;

    rotateShell(arr, s, r);
    display(arr);
    return 0;
}
