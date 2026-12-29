#include <algorithm>
#include <cstdio>
#include <fstream>
#include <iostream>
#include <vector>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (ifstream("BAI3.INP").good()) {
        freopen("BAI3.INP", "r", stdin);
        freopen("BAI3.OUT", "w", stdout);
    }

    int m, n;
    if (!(cin >> m >> n)) return 0;
    const long long NEG_INF = -(1LL << 60);
    vector<long long> dp0(n, NEG_INF), dp1(n, NEG_INF);

    for (int i = 0; i < m; ++i) {
        for (int j = 0; j < n; ++j) {
            long long val;
            cin >> val;
            if (i == 0 && j == 0) {
                dp0[0] = val;
                dp1[0] = 2 * val;
            } else {
                long long best0 = dp0[j];
                long long best1 = dp1[j];
                if (j > 0) {
                    best0 = max(best0, dp0[j - 1]);
                    best1 = max(best1, dp1[j - 1]);
                }
                dp0[j] = best0 + val;
                dp1[j] = max(best1 + val, best0 + 2 * val);
            }
        }
    }

    cout << max(dp0[n - 1], dp1[n - 1]) << '\n';
    return 0;
}
