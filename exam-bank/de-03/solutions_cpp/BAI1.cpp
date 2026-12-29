#include <algorithm>
#include <cstdio>
#include <fstream>
#include <iostream>
#include <vector>

using namespace std;

static constexpr long long MOD = 1000000007LL;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (ifstream("BAI1.INP").good()) {
        freopen("BAI1.INP", "r", stdin);
        freopen("BAI1.OUT", "w", stdout);
    }

    int n;
    long long k;
    if (!(cin >> n >> k)) return 0;
    vector<int> a(n);
    int max_a = 1;
    for (int i = 0; i < n; ++i) {
        cin >> a[i];
        max_a = max(max_a, a[i]);
    }

    vector<long long> sigma(max_a + 1, 0);
    for (int d = 1; d <= max_a; ++d) {
        for (int mult = d; mult <= max_a; mult += d) {
            sigma[mult] += d;
        }
    }

    long long total_mod = 0;
    int cnt_div = 0;
    for (int v : a) {
        long long s = sigma[v];
        total_mod = (total_mod + s) % MOD;
        if (s % k == 0) ++cnt_div;
    }

    cout << total_mod << ' ' << cnt_div << '\n';
    return 0;
}
