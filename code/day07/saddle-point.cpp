#include <iostream>
#include <vector>
using namespace std;

void saddlePoint(const vector<vector<int>>& arr) {
    int n = (int)arr.size();
    for (int i = 0; i < n; i++) {
        int svj = 0;    // column of the smallest value in row i
        for (int j = 1; j < n; j++) {
            if (arr[i][j] < arr[i][svj]) {
                svj = j;
            }
        }

        bool isSaddle = true;
        for (int k = 0; k < n; k++) {
            if (arr[k][svj] > arr[i][svj]) {
                isSaddle = false;
                break;
            }
        }

        if (isSaddle) {
            cout << arr[i][svj] << "\n";
            return;
        }
    }
    cout << "Invalid input" << "\n";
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

    saddlePoint(arr);
    return 0;
}
