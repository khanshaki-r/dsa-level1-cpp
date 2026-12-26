#include <iostream>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;

    int minr = 0, minc = 0;
    int maxr = n - 1, maxc = m - 1;
    int shell = 1;

    while (minr <= maxr && minc <= maxc) {
        int rows = maxr - minr + 1;
        int cols = maxc - minc + 1;
        cout << "shell " << shell << ": rows " << minr << " to " << maxr
             << ", cols " << minc << " to " << maxc
             << " (" << rows << " x " << cols << ")" << "\n";

        minr++;
        minc++;
        maxr--;
        maxc--;
        shell++;
    }
    return 0;
}
