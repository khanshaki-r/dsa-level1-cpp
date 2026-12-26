#include <iostream>
#include <vector>
using namespace std;

void display(const vector<int>& arr) {
    for (int i = 0; i < (int)arr.size(); i++) {
        cout << arr[i] << " ";
    }
    cout << "\n";
}

void changeCopy(vector<int> arr) {
    arr[0] = 99;
}

void changeOriginal(vector<int>& arr) {
    arr[0] = 99;
}

int main() {
    int n;
    cin >> n;
    vector<int> marks(n);
    for (int i = 0; i < n; i++) {
        cin >> marks[i];
    }

    changeCopy(marks);
    display(marks);

    changeOriginal(marks);
    display(marks);
    return 0;
}
