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

    int n, cap;
    if (!(cin >> n >> cap)) return 0;
    vector<long long> dp(cap + 1, 0);
    for (int i = 0; i < n; ++i) {
        int w;
        long long v;
        cin >> w >> v;
        for (int c = cap; c >= w; --c) {
            dp[c] = max(dp[c], dp[c - w] + v);
        }
    }

    cout << dp[cap] << '\n';
    return 0;
}
