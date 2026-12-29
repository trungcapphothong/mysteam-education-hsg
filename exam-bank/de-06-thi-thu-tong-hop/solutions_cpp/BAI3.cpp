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

    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];

    vector<long long> vals = a;
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    int m = (int)vals.size();

    vector<int> bit_len(m + 1, 0);
    vector<long long> bit_sum(m + 1, 0);

    int max_len = 0;
    long long max_sum = 0;

    for (long long x : a) {
        int r = (int)(lower_bound(vals.begin(), vals.end(), x) - vals.begin()) + 1;
        int best_l = 0;
        long long best_s = 0;
        for (int i = r - 1; i > 0; i -= i & -i) {
            best_l = max(best_l, bit_len[i]);
            best_s = max(best_s, bit_sum[i]);
        }
        int cur_l = best_l + 1;
        long long cur_s = best_s + x;
        max_len = max(max_len, cur_l);
        max_sum = max(max_sum, cur_s);
        for (int i = r; i <= m; i += i & -i) {
            bit_len[i] = max(bit_len[i], cur_l);
            bit_sum[i] = max(bit_sum[i], cur_s);
        }
    }

    cout << max_len << ' ' << max_sum << '\n';
    return 0;
}
