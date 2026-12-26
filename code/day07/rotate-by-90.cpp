#include <iostream>
#include <utility>
#include <vector>
using namespace std;

void transpose(vector<vector<int>>& arr) {
    int n = (int)arr.size();
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            swap(arr[i][j], arr[j][i]);
        }
    }
}

void reverseRows(vector<vector<int>>& arr) {
    int n = (int)arr.size();
    for (int i = 0; i < n; i++) {
        int left = 0;
        int right = n - 1;
        while (left < right) {
            swap(arr[i][left], arr[i][right]);
            left++;
            right--;
        }
    }
}

void display(const vector<vector<int>>& arr) {
    int n = (int)arr.size();
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            cout << arr[i][j] << " ";
        }
        cout << "\n";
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

    transpose(arr);
    reverseRows(arr);
    display(arr);
    return 0;
}
