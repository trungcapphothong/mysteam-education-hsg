#include <algorithm>
#include <cstdio>
#include <fstream>
#include <iostream>
#include <vector>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (ifstream("BAI5.INP").good()) {
        freopen("BAI5.INP", "r", stdin);
        freopen("BAI5.OUT", "w", stdout);
    }

    int n, q;
    if (!(cin >> n >> q)) return 0;
    const long long INF = (1LL << 60);
    int sz = 1;
    while (sz < n) sz <<= 1;

    vector<long long> seg(2 * sz, INF);
    for (int i = 0; i < n; ++i) cin >> seg[sz + i];
    for (int i = sz - 1; i >= 1; --i) seg[i] = min(seg[i << 1], seg[(i << 1) | 1]);

    while (q--) {
        int t;
        cin >> t;
        if (t == 1) {
            int pos;
            long long val;
            cin >> pos >> val;
            int p = sz + pos - 1;
            seg[p] = val;
            for (p >>= 1; p > 0; p >>= 1) seg[p] = min(seg[p << 1], seg[(p << 1) | 1]);
        } else {
            int l, r;
            cin >> l >> r;
            l += sz - 1;
            r += sz - 1;
            long long ans = INF;
            while (l <= r) {
                if (l & 1) ans = min(ans, seg[l++]);
                if (!(r & 1)) ans = min(ans, seg[r--]);
                l >>= 1;
                r >>= 1;
            }
            cout << ans << '\n';
        }
    }
    return 0;
}
