#include <iostream>
#include <vector>
using namespace std;

void readArray(vector<int>& arr) {
    for (int i = 0; i < (int)arr.size(); i++) {
        cin >> arr[i];
    }
}

int main() {
    int n1;
    cin >> n1;
    vector<int> a1(n1);
    readArray(a1);

    int n2;
    cin >> n2;
    vector<int> a2(n2);
    readArray(a2);

    vector<int> diff(n2);
    int c = 0;

    int i = n1 - 1;
    int j = n2 - 1;
    int k = n2 - 1;
    while (k >= 0) {
        int a1v = i >= 0 ? a1[i] : 0;
        int d = a2[j] + c - a1v;

        if (d < 0) {
            d += 10;
            c = -1;
        } else {
            c = 0;
        }
        diff[k] = d;

        i--;
        j--;
        k--;
    }

    int idx = 0;
    while (idx < n2 - 1 && diff[idx] == 0) {
        idx++;
    }
    while (idx < n2) {
        cout << diff[idx] << "\n";
        idx++;
    }
    return 0;
}
