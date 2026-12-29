#include <cstdio>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>

using namespace std;

static constexpr int MOD = 1000000007;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (ifstream("BAI3.INP").good()) {
        freopen("BAI3.INP", "r", stdin);
        freopen("BAI3.OUT", "w", stdout);
    }

    int m, n;
    if (!(cin >> m >> n)) return 0;
    vector<string> grid(m);
    for (int i = 0; i < m; ++i) cin >> grid[i];

    if (grid[0][0] == '#' || grid[m - 1][n - 1] == '#') {
        cout << 0 << '\n';
        return 0;
    }

    vector<int> dp(n, 0);
    dp[0] = 1;
    for (int i = 0; i < m; ++i) {
        if (grid[i][0] == '#') dp[0] = 0;
        for (int j = 1; j < n; ++j) {
            if (grid[i][j] == '#') {
                dp[j] = 0;
            } else {
                int v = dp[j] + dp[j - 1];
                dp[j] = (v >= MOD) ? (v - MOD) : v;
            }
        }
    }

    cout << dp[n - 1] << '\n';
    return 0;
}
