#include <algorithm>
#include <cstdio>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (ifstream("BAI3.INP").good()) {
        freopen("BAI3.INP", "r", stdin);
        freopen("BAI3.OUT", "w", stdout);
    }

    string x, y;
    if (!(cin >> x >> y)) return 0;
    int m = (int)x.size(), n = (int)y.size();
    vector<int> prev_dp(n + 1, 0), cur_dp(n + 1, 0);

    for (int i = 1; i <= m; ++i) {
        char cx = x[i - 1];
        for (int j = 1; j <= n; ++j) {
            if (cx == y[j - 1]) {
                cur_dp[j] = prev_dp[j - 1] + 1;
            } else {
                cur_dp[j] = max(prev_dp[j], cur_dp[j - 1]);
            }
        }
        swap(prev_dp, cur_dp);
    }

    cout << prev_dp[n] << '\n';
    return 0;
}
