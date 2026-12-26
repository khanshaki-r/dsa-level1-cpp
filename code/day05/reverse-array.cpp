#include <iostream>
#include <vector>
using namespace std;

void display(const vector<int>& arr) {
    for (int i = 0; i < (int)arr.size(); i++) {
        cout << arr[i] << " ";
    }
    cout << "\n";
}

void reverseArray(vector<int>& arr) {
    int i = 0;
    int j = (int)arr.size() - 1;
    while (i < j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;

        i++;
        j--;
    }
}

int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }

    reverseArray(arr);
    display(arr);
    return 0;
}
