#include <iostream>
#include <vector>
using namespace std;

void exitPoint(const vector<vector<int>>& arr) {
    int n = (int)arr.size();
    int m = (int)arr[0].size();
    int i = 0, j = 0;
    int dir = 0;    // 0 east, 1 south, 2 west, 3 north

    while (true) {
        dir = (dir + arr[i][j]) % 4;

        if (dir == 0) {
            j++;
        } else if (dir == 1) {
            i++;
        } else if (dir == 2) {
            j--;
        } else {
            i--;
        }

        if (i < 0) {
            i++;
            break;
        } else if (j < 0) {
            j++;
            break;
        } else if (i == n) {
            i--;
            break;
        } else if (j == m) {
            j--;
            break;
        }
    }

    cout << i << "\n";
    cout << j << "\n";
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

    exitPoint(arr);
    return 0;
}
