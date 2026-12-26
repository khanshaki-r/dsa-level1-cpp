#include <iostream>
using namespace std;

int main() {
    int marks;
    cin >> marks;

    if (marks > 90) {
        cout << "excellent" << "\n";
    } else if (marks > 80) {
        cout << "good" << "\n";
    } else if (marks > 70) {
        cout << "fair" << "\n";
    } else if (marks > 60) {
        cout << "meets expectations" << "\n";
    } else {
        cout << "below par" << "\n";
    }
    return 0;
}
