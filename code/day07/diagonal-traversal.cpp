#include <iostream>
#include <vector>
using namespace std;

void diagonalTraversal(const vector<vector<int>>& arr) {
    int n = (int)arr.size();
    for (int g = 0; g < n; g++) {
        for (int i = 0, j = g; j < n; i++, j++) {
            cout << arr[i][j] << "\n";
        }
    }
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

    diagonalTraversal(arr);
    return 0;
}
