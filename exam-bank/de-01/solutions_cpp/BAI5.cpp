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
    vector<long long> a(n + 1, 0), bit(n + 1, 0);
    for (int i = 1; i <= n; ++i) {
        cin >> a[i];
        bit[i] += a[i];
        int nxt = i + (i & -i);
        if (nxt <= n) bit[nxt] += bit[i];
    }

    auto query = [&](int i) {
        long long s = 0;
        for (; i > 0; i -= i & -i) s += bit[i];
        return s;
    };

    while (q--) {
        int t;
        cin >> t;
        if (t == 1) {
            int pos;
            long long val;
            cin >> pos >> val;
            long long diff = val - a[pos];
            a[pos] = val;
            for (int i = pos; i <= n; i += i & -i) bit[i] += diff;
        } else {
            int l, r;
            cin >> l >> r;
            cout << (query(r) - query(l - 1)) << '\n';
        }
    }
    return 0;
}
