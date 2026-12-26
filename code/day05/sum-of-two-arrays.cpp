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

    vector<int> sum(n1 > n2 ? n1 : n2);
    int carry = 0;

    int i = n1 - 1;
    int j = n2 - 1;
    int k = (int)sum.size() - 1;
    while (k >= 0) {
        int d = carry;
        if (i >= 0) {
            d += a1[i];
        }
        if (j >= 0) {
            d += a2[j];
        }

        carry = d / 10;
        sum[k] = d % 10;

        i--;
        j--;
        k--;
    }

    if (carry != 0) {
        cout << carry << "\n";
    }
    for (int p = 0; p < (int)sum.size(); p++) {
        cout << sum[p] << "\n";
    }
    return 0;
}
