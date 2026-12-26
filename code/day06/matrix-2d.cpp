#include <iostream>
#include <vector>
using namespace std;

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

    display(arr);
    return 0;
}
