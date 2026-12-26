#include <iostream>
using namespace std;

void addTen(int x) {
    x = x + 10;
    cout << "andar x = " << x << "\n";
}

int main() {
    int a;
    cin >> a;
    addTen(a);
    cout << "bahar a = " << a << "\n";
    return 0;
}
